/**
 * Core type definitions for the Workflow Platform
 */

// ============================================================================
// Node Types
// ============================================================================

export enum NodeType {
  TRIGGER = "trigger",
  ACTION = "action",
  CONDITION = "condition",
  TRANSFORM = "transform",
  DELAY = "delay",
  WEBHOOK = "webhook",
  HTTP_REQUEST = "httpRequest",
  EMAIL = "email",
  SLACK = "slack",
}

// ============================================================================
// Workflow Status
// ============================================================================

export enum WorkflowStatus {
  DRAFT = "DRAFT",
  ACTIVE = "ACTIVE",
  ARCHIVED = "ARCHIVED",
}

export enum RunStatus {
  PENDING = "PENDING",
  RUNNING = "RUNNING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  CANCELLED = "CANCELLED",
}

export enum NodeExecutionStatus {
  PENDING = "PENDING",
  RUNNING = "RUNNING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  SKIPPED = "SKIPPED",
}

// ============================================================================
// Node Definitions
// ============================================================================

export interface Position {
  x: number;
  y: number;
}

export interface NodeData {
  label: string;
  type: NodeType;
  nodeType: string; // Specific type e.g. "http-trigger"
  config?: Record<string, any>;
  description?: string;
}

export interface NodeDefinition {
  id: string;
  type: NodeType;
  position: Position;
  data: NodeData;
}

export interface EdgeDefinition {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  label?: string;
  animated?: boolean;
  style?: Record<string, any>;
}

// ============================================================================
// Workflow Definitions
// ============================================================================

export interface WorkflowDefinition {
  nodes: NodeDefinition[];
  edges: EdgeDefinition[];
  viewport?: {
    x: number;
    y: number;
    zoom: number;
  };
}

export interface Workflow {
  id: string;
  name: string;
  definition: WorkflowDefinition;
  status?: WorkflowStatus;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// Execution Context
// ============================================================================

export interface ExecutionContext {
  workflowId: string;
  runId: string;
  variables: Record<string, any>;
  nodeResults: Map<string, NodeExecutionResult>;
  startTime: Date;
  currentNodeId?: string;
}

export interface NodeExecutionResult {
  nodeId: string;
  status: NodeExecutionStatus;
  output?: any;
  error?: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
}

export interface WorkflowRun {
  id: string;
  workflowId: string;
  status: RunStatus;
  input?: Record<string, any>;
  output?: Record<string, any>;
  error?: string;
  nodeExecutions?: NodeExecutionResult[];
  createdAt: Date;
  updatedAt: Date;
  startedAt?: Date;
  completedAt?: Date;
}

// ============================================================================
// API Request/Response Types
// ============================================================================

export interface CreateWorkflowRequest {
  name: string;
  definition: WorkflowDefinition;
  status?: WorkflowStatus;
}

export interface UpdateWorkflowRequest {
  name?: string;
  definition?: WorkflowDefinition;
  status?: WorkflowStatus;
}

export interface ExecuteWorkflowRequest {
  input?: Record<string, any>;
}

export interface ExecuteWorkflowResponse {
  runId: string;
  status: RunStatus;
}

export interface ListWorkflowsResponse {
  workflows: Workflow[];
  total: number;
}

export interface ListRunsResponse {
  runs: WorkflowRun[];
  total: number;
}

// ============================================================================
// WebSocket Events
// ============================================================================

export enum WebSocketEvent {
  RUN_STARTED = "run:started",
  RUN_UPDATED = "run:updated",
  RUN_COMPLETED = "run:completed",
  RUN_FAILED = "run:failed",
  NODE_STARTED = "node:started",
  NODE_COMPLETED = "node:completed",
  NODE_FAILED = "node:failed",
}

export interface RunStatusUpdate {
  runId: string;
  status: RunStatus;
  currentNodeId?: string;
  completedNodes: string[];
  failedNodes: string[];
  progress: number; // 0-100
}

export interface NodeStatusUpdate {
  runId: string;
  nodeId: string;
  status: NodeExecutionStatus;
  output?: any;
  error?: string;
}
