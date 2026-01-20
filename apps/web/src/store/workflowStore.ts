import { create } from "zustand";
import {
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Connection,
} from "reactflow";
import { api } from "../lib/api";

export interface WorkflowNode extends Node {
  data: {
    label: string;
    type: "trigger" | "action" | "condition";
    nodeType?: string;
    config?: Record<string, unknown>;
  };
}

export type NodeExecutionStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED";

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: Edge[];
  selectedNodeId: string | null;
  workflowName: string;
  currentWorkflowId: string | null;
  isSaving: boolean;
  isLoading: boolean;
  runs: any[];
  nodeStatus: Record<string, NodeExecutionStatus>;

  // Actions
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (node: WorkflowNode) => void;
  removeNode: (nodeId: string) => void;
  updateNodeConfig: (nodeId: string, config: Record<string, unknown>) => void;
  updateNodeLabel: (nodeId: string, label: string) => void;
  setSelectedNode: (nodeId: string | null) => void;
  setWorkflowName: (name: string) => void;
  clearWorkflow: () => void;

  // Async Actions
  saveWorkflow: () => Promise<void>;
  loadWorkflow: (id: string) => Promise<void>;
  fetchRuns: () => Promise<void>;
  setNodeStatus: (nodeId: string, status: NodeExecutionStatus) => void;
  resetNodeStatus: () => void;
}

const initialNodes: WorkflowNode[] = [];
const initialEdges: Edge[] = [];

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: initialNodes,
  edges: initialEdges,
  selectedNodeId: null,
  workflowName: "Untitled Workflow",
  currentWorkflowId: null,
  isSaving: false,
  isLoading: false,
  runs: [],
  nodeStatus: {},

  setNodeStatus: (nodeId, status) => {
    set((state) => ({
      nodeStatus: {
        ...state.nodeStatus,
        [nodeId]: status,
      },
    }));
  },

  resetNodeStatus: () => {
    set({ nodeStatus: {} });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes) as WorkflowNode[],
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          animated: true,
          style: { stroke: "#7c3aed", strokeWidth: 2 },
        },
        get().edges,
      ),
    });
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
    });
  },

  removeNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId,
      ),
      selectedNodeId:
        get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    });
  },

  updateNodeConfig: (nodeId, config) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, config } } : node,
      ),
    });
  },

  updateNodeLabel: (nodeId, label) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, label } } : node,
      ),
    });
  },

  setSelectedNode: (nodeId) => {
    set({ selectedNodeId: nodeId });
  },

  setWorkflowName: (name) => {
    set({ workflowName: name });
  },

  clearWorkflow: () => {
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      workflowName: "Untitled Workflow",
      currentWorkflowId: null,
    });
  },

  saveWorkflow: async () => {
    const { nodes, edges, workflowName, currentWorkflowId } = get();
    set({ isSaving: true });
    try {
      const definition = { nodes, edges };
      if (currentWorkflowId) {
        await api.updateWorkflow(currentWorkflowId, {
          name: workflowName,
          definition,
        });
      } else {
        const result = await api.createWorkflow({
          name: workflowName,
          definition,
        });
        set({ currentWorkflowId: result.id });
      }
    } catch (error) {
      console.error("Failed to save workflow:", error);
    } finally {
      set({ isSaving: false });
    }
  },

  loadWorkflow: async (id: string) => {
    set({ isLoading: true });
    try {
      const workflow = await api.getWorkflow(id);
      set({
        currentWorkflowId: workflow.id,
        workflowName: workflow.name,
        nodes: workflow.definition.nodes || [],
        edges: workflow.definition.edges || [],
      });
    } catch (error) {
      console.error("Failed to load workflow:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchRuns: async () => {
    const { currentWorkflowId } = get();
    if (!currentWorkflowId) return;

    try {
      const runs = await api.getRuns(currentWorkflowId);
      set({ runs });
    } catch (error) {
      console.error("Failed to fetch runs:", error);
    }
  },
}));
