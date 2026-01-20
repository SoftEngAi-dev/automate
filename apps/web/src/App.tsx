import { useState, useCallback, useRef, DragEvent, useEffect } from "react";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  ReactFlowProvider,
  ReactFlowInstance,
  Node,
} from "reactflow";
import "reactflow/dist/style.css";

import { nodeTypes } from "./components/nodes";
import Sidebar from "./components/Sidebar";
import NodePanel from "./components/NodePanel";
import FlowBuilder from "./components/FlowBuilder";
import Toolbar from "./components/Toolbar";
import { useWorkflowStore, WorkflowNode } from "./store/workflowStore";
import { type NodeCategory, getNodeConfig, categoryColors } from "./lib/nodeRegistry";
import { edgeTypes } from "./components/edges";
import { socket } from "./lib/api-client";

let idCount = 0;
const getId = () => `node_${idCount++}`;

function WorkflowEditor() {
  const [showFlowBuilder, setShowFlowBuilder] = useState(false);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null);

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNode,
    selectedNodeId,
    setNodeStatus,
    resetNodeStatus,
  } = useWorkflowStore();

  useEffect(() => {
    const onNodeStarted = (data: { nodeId: string }) =>
      setNodeStatus(data.nodeId, "RUNNING");
    const onNodeCompleted = (data: { nodeId: string }) =>
      setNodeStatus(data.nodeId, "COMPLETED");
    const onNodeFailed = (data: { nodeId: string }) =>
      setNodeStatus(data.nodeId, "FAILED");
    const onRunStarted = () => resetNodeStatus();

    socket.on("node:started", onNodeStarted);
    socket.on("node:completed", onNodeCompleted);
    socket.on("node:failed", onNodeFailed);
    socket.on("run:started", onRunStarted);

    return () => {
      socket.off("node:started", onNodeStarted);
      socket.off("node:completed", onNodeCompleted);
      socket.off("node:failed", onNodeFailed);
      socket.off("run:started", onRunStarted);
    };
  }, [setNodeStatus, resetNodeStatus]);

  const onInit = useCallback((instance: ReactFlowInstance) => {
    reactFlowInstance.current = instance;
  }, []);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode],
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const data = event.dataTransfer.getData("application/reactflow");
      if (!data || !reactFlowInstance.current || !reactFlowWrapper.current) {
        return;
      }

      const nodeTemplate = JSON.parse(data);
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.current.screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode: WorkflowNode = {
        id: getId(),
        type: nodeTemplate.type,
        position,
        data: {
          label: nodeTemplate.label,
          type: getNodeCategory(nodeTemplate.type),
          nodeType: nodeTemplate.type,
          config: {},
        },
      };

      addNode(newNode);
    },
    [addNode],
  );

  const toggleFlowBuilder = () => {
    setShowFlowBuilder(!showFlowBuilder);
  };

  return (
    <div className="workflow-container">
      <Sidebar
        onToggleFlowBuilder={toggleFlowBuilder}
        showFlowBuilder={showFlowBuilder}
      />

      {showFlowBuilder ? (
        <FlowBuilder onSwitchToCanvas={() => setShowFlowBuilder(false)} />
      ) : (
        <div className="editor-wrapper" ref={reactFlowWrapper}>
          <Toolbar />
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={onInit}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onDragOver={onDragOver}
            onDrop={onDrop}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            snapToGrid
            snapGrid={[16, 16]}
            defaultEdgeOptions={{
              type: "deletable",
              animated: true,
              style: { stroke: "#7c3aed", strokeWidth: 2 },
            }}
          >
            <Controls className="flow-controls" />
            <MiniMap
              className="flow-minimap"
              nodeColor={(node) => {
                const category = getCategoryFromNodeType(node.type);
                return categoryColors[category] || "#6b7280";
              }}
            />
            <Background gap={16} size={1} color="#2a2a4a" />
          </ReactFlow>
        </div>
      )}

      {selectedNodeId && !showFlowBuilder && <NodePanel />}
    </div>
  );
}

function getNodeCategory(nodeType: string): NodeCategory {
  const config = getNodeConfig(nodeType);
  return config?.category || "automation";
}

function getCategoryFromNodeType(nodeType: string | undefined): NodeCategory {
  if (!nodeType) return "automation";
  return getNodeCategory(nodeType);
}

export default function App() {
  return (
    <ReactFlowProvider>
      <WorkflowEditor />
    </ReactFlowProvider>
  );
}
