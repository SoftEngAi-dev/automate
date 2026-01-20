/**
 * Shared constants for the Workflow Platform
 */

// ============================================================================
// Default Values
// ============================================================================

export const DEFAULT_WORKFLOW_NAME = "Untitled Workflow";

export const DEFAULT_NODE_WIDTH = 150;
export const DEFAULT_NODE_HEIGHT = 40;

export const DEFAULT_VIEWPORT = {
  x: 0,
  y: 0,
  zoom: 1,
};

// ============================================================================
// Execution Configuration
// ============================================================================

export const MAX_EXECUTION_TIME_MS = 5 * 60 * 1000; // 5 minutes
export const MAX_RETRY_ATTEMPTS = 3;
export const RETRY_DELAY_MS = 1000;

// ============================================================================
// Queue Configuration
// ============================================================================

export const WORKFLOW_QUEUE_NAME = "workflow-execution";

export const QUEUE_OPTIONS = {
  attempts: MAX_RETRY_ATTEMPTS,
  backoff: {
    type: "exponential" as const,
    delay: RETRY_DELAY_MS,
  },
  removeOnComplete: false,
  removeOnFail: false,
};

// ============================================================================
// Node Type Metadata
// ============================================================================

export const NODE_TYPE_LABELS: Record<string, string> = {
  trigger: "Manual Trigger",
  action: "Action",
  condition: "If/Else",
  transform: "Transform Data",
  delay: "Delay",
  webhook: "Webhook",
  httpRequest: "HTTP Request",
  email: "Send Email",
  slack: "Slack Message",
};

export const NODE_TYPE_COLORS: Record<string, string> = {
  trigger: "#10b981", // green
  action: "#3b82f6", // blue
  condition: "#f59e0b", // amber
  transform: "#8b5cf6", // purple
  delay: "#6366f1", // indigo
  webhook: "#ec4899", // pink
  httpRequest: "#06b6d4", // cyan
  email: "#ef4444", // red
  slack: "#14b8a6", // teal
};

// ============================================================================
// Validation Rules
// ============================================================================

export const VALIDATION_RULES = {
  MIN_WORKFLOW_NAME_LENGTH: 1,
  MAX_WORKFLOW_NAME_LENGTH: 100,
  MIN_NODES: 1,
  MAX_NODES: 100,
  MAX_EDGES: 200,
};

// ============================================================================
// API Configuration
// ============================================================================

export const API_ENDPOINTS = {
  WORKFLOWS: "/api/workflows",
  WORKFLOW_BY_ID: (id: string) => `/api/workflows/${id}`,
  EXECUTE_WORKFLOW: (id: string) => `/api/workflows/${id}/execute`,
  RUNS: "/api/runs",
  RUN_BY_ID: (id: string) => `/api/runs/${id}`,
  WORKFLOW_RUNS: (workflowId: string) => `/api/workflows/${workflowId}/runs`,
};

// ============================================================================
// WebSocket Configuration
// ============================================================================

export const WEBSOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
  SUBSCRIBE_RUN: "subscribe:run",
  UNSUBSCRIBE_RUN: "unsubscribe:run",
  RUN_UPDATE: "run:update",
  NODE_UPDATE: "node:update",
};
