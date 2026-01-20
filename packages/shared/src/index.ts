/**
 * Shared package exports
 * Provides types, constants, and utilities for the Workflow Platform
 */

// Export all types
export * from "./types";

// Export all constants
export * from "./constants";

// Legacy interfaces (kept for backward compatibility)
export interface INodeData {
  type?: string;
  nodeType?: string;
  label?: string;
  config?: any;
}

export interface INode {
  id: string;
  type: string;
  data: INodeData;
}

export interface IWorkflowDefinition {
  nodes: INode[];
  edges: any[];
}

export interface IWorkflow {
  id: string;
  name: string;
  definition: IWorkflowDefinition;
  updatedAt: string;
}
