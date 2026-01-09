import { useState, useCallback, useRef, DragEvent } from 'react';
import ReactFlow, {
    MiniMap,
    Controls,
    Background,
    ReactFlowProvider,
    ReactFlowInstance,
    Node,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { nodeTypes } from './components/nodes';
import Sidebar from './components/Sidebar';
import NodePanel from './components/NodePanel';
import FlowBuilder from './components/FlowBuilder';
import Toolbar from './components/Toolbar';
import { useWorkflowStore, WorkflowNode } from './store/workflowStore';
import { categoryColors, type NodeCategory } from './lib/nodeRegistry';

let id = 0;
const getId = () => `node_${id++}`;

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
    } = useWorkflowStore();

    const onInit = useCallback((instance: ReactFlowInstance) => {
        reactFlowInstance.current = instance;
    }, []);

    const onNodeClick = useCallback(
        (_: React.MouseEvent, node: Node) => {
            setSelectedNode(node.id);
        },
        [setSelectedNode]
    );

    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
    }, [setSelectedNode]);

    const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: DragEvent<HTMLDivElement>) => {
            event.preventDefault();

            const data = event.dataTransfer.getData('application/reactflow');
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
        [addNode]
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
                        fitView
                        snapToGrid
                        snapGrid={[16, 16]}
                        defaultEdgeOptions={{
                            animated: true,
                            style: { stroke: '#7c3aed', strokeWidth: 2 },
                        }}
                    >
                        <Controls className="flow-controls" />
                        <MiniMap
                            className="flow-minimap"
                            nodeColor={(node) => {
                                const category = getCategoryFromNodeType(node.type);
                                return categoryColors[category] || '#6b7280';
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

function getNodeCategory(nodeType: string): 'trigger' | 'action' | 'condition' {
    if (nodeType?.includes('trigger') || nodeType?.includes('webhook') || nodeType?.includes('schedule') || nodeType?.includes('form') || nodeType?.includes('email-received')) {
        return 'trigger';
    }
    if (nodeType?.includes('if') || nodeType?.includes('switch') || nodeType?.includes('loop') || nodeType?.includes('filter') || nodeType?.includes('delay')) {
        return 'condition';
    }
    return 'action';
}

function getCategoryFromNodeType(nodeType: string | undefined): NodeCategory {
    if (!nodeType) return 'actions';
    if (nodeType.includes('trigger') || nodeType === 'webhook' || nodeType === 'schedule' || nodeType === 'form-submit' || nodeType === 'email-received') {
        return 'triggers';
    }
    if (nodeType === 'if-else' || nodeType === 'switch' || nodeType === 'loop' || nodeType === 'filter' || nodeType === 'delay') {
        return 'logic';
    }
    if (nodeType === 'transform' || nodeType === 'parse-json' || nodeType === 'merge' || nodeType === 'split' || nodeType === 'set-variable' || nodeType === 'javascript') {
        return 'data';
    }
    if (nodeType === 'google-sheets' || nodeType === 'slack' || nodeType === 'discord' || nodeType === 'openai' || nodeType === 'stripe' || nodeType === 'notion') {
        return 'integrations';
    }
    return 'actions';
}

export default function App() {
    return (
        <ReactFlowProvider>
            <WorkflowEditor />
        </ReactFlowProvider>
    );
}
