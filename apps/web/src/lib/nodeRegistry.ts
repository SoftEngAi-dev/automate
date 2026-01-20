import {
  Globe,
  Webhook,
  Clock,
  FileInput,
  MailOpen,
  Send,
  Mail,
  Database,
  Bell,
  GitBranch,
  Github,
  Repeat,
  Clock3,
  Shuffle,
  Variable,
  Code,
  Sheet,
  MessageSquare,
  Brain,
  type LucideIcon,
} from "lucide-react";

export type NodeCategory =
  | "brain"
  | "automation"
  | "logic"
  | "memory"
  | "interface";

export interface NodeTypeConfig {
  type: string;
  label: string;
  description: string;
  icon: LucideIcon;
  category: NodeCategory;
  color: string;
  inputs: number;
  outputs: number;
  outputLabels?: string[];
  configFields?: ConfigField[];
}

export interface ConfigField {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "number" | "boolean";
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}

export const categoryColors: Record<NodeCategory, string> = {
  brain: "#ec4899",
  automation: "#3b82f6",
  logic: "#f59e0b",
  memory: "#10b981",
  interface: "#7c3aed",
};

export const categoryLabels: Record<NodeCategory, string> = {
  brain: "Brain",
  automation: "Automation",
  logic: "Logic",
  memory: "Memory",
  interface: "Interface",
};

export const categoryIcons: Record<NodeCategory, LucideIcon> = {
  brain: Brain,
  automation: Clock,
  logic: GitBranch,
  memory: Database,
  interface: MessageSquare,
};

export const nodeRegistry: NodeTypeConfig[] = [
  // ===== AUTOMATION =====
  {
    type: "http-trigger",
    label: "HTTP Trigger",
    description: "Start via HTTP request",
    icon: Globe,
    category: "automation",
    color: categoryColors.automation,
    inputs: 0,
    outputs: 1,
    configFields: [
      {
        name: "method",
        label: "Method",
        type: "select",
        options: [
          { value: "GET", label: "GET" },
          { value: "POST", label: "POST" },
          { value: "PUT", label: "PUT" },
          { value: "DELETE", label: "DELETE" },
        ],
      },
      {
        name: "path",
        label: "Path",
        type: "text",
        placeholder: "/api/webhook",
      },
    ],
  },
  {
    type: "webhook",
    label: "Webhook",
    description: "Listen for external calls",
    icon: Webhook,
    category: "automation",
    color: categoryColors.automation,
    inputs: 0,
    outputs: 1,
    configFields: [
      {
        name: "secret",
        label: "Secret Key",
        type: "text",
        placeholder: "Optional secret",
      },
    ],
  },
  {
    type: "schedule",
    label: "Schedule",
    description: "Run on cron schedule",
    icon: Clock,
    category: "automation",
    color: categoryColors.automation,
    inputs: 0,
    outputs: 1,
    configFields: [
      {
        name: "cron",
        label: "Cron (0 * * * *)",
        type: "text",
        placeholder: "0 * * * *",
      },
      {
        name: "timezone",
        label: "Timezone",
        type: "text",
        placeholder: "UTC",
      },
    ],
  },
  {
    type: "form-submit",
    label: "Form Submit",
    description: "Trigger on form submission",
    icon: FileInput,
    category: "automation",
    color: categoryColors.automation,
    inputs: 0,
    outputs: 1,
    configFields: [
      { name: "formId", label: "Form ID", type: "text", required: true },
    ],
  },
  {
    type: "email-received",
    label: "Email Received",
    description: "Trigger on new email",
    icon: MailOpen,
    category: "automation",
    color: categoryColors.automation,
    inputs: 0,
    outputs: 1,
    configFields: [
      { name: "mailbox", label: "Mailbox", type: "text", placeholder: "inbox" },
      { name: "filter", label: "Subject Filter", type: "text" },
    ],
  },
  {
    type: "http-request",
    label: "HTTP Request",
    description: "Make API/HTTP calls",
    icon: Send,
    category: "automation",
    color: categoryColors.automation,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "url", label: "URL", type: "text", required: true },
      {
        name: "method",
        label: "Method",
        type: "select",
        options: [
          { value: "GET", label: "GET" },
          { value: "POST", label: "POST" },
          { value: "PUT", label: "PUT" },
          { value: "PATCH", label: "PATCH" },
          { value: "DELETE", label: "DELETE" },
        ],
      },
      { name: "headers", label: "Headers", type: "textarea" },
      { name: "body", label: "Body", type: "textarea" },
    ],
  },
  {
    type: "send-email",
    label: "Send Email",
    description: "Send email via SMTP",
    icon: Mail,
    category: "automation",
    color: categoryColors.automation,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "to", label: "To", type: "text", required: true },
      { name: "subject", label: "Subject", type: "text", required: true },
      { name: "body", label: "Body", type: "textarea", required: true },
    ],
  },
  {
    type: "database-query",
    label: "DB Query",
    description: "Run SQL queries",
    icon: Database,
    category: "automation",
    color: categoryColors.automation,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "query", label: "SQL Query", type: "textarea", required: true },
    ],
  },
  {
    type: "notification",
    label: "Notify",
    description: "Send push notification",
    icon: Bell,
    category: "automation",
    color: categoryColors.automation,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },

  // ===== LOGIC =====
  {
    type: "if-else",
    label: "If/Else",
    description: "Conditional branch",
    icon: GitBranch,
    category: "logic",
    color: categoryColors.logic,
    inputs: 1,
    outputs: 2,
    outputLabels: ["True", "False"],
    configFields: [
      { name: "value1", label: "Value 1", type: "text", required: true },
      {
        name: "condition",
        label: "Condition",
        type: "select",
        options: [
          { value: "equals", label: "Equals" },
          { value: "notEquals", label: "Not Equals" },
          { value: "greaterThan", label: "Greater Than" },
          { value: "lessThan", label: "Less Than" },
          { value: "contains", label: "Contains" },
        ],
      },
      { name: "value2", label: "Value 2", type: "text", required: true },
    ],
  },
  {
    type: "delay",
    label: "Delay",
    description: "Wait for duration",
    icon: Clock3,
    category: "logic",
    color: categoryColors.logic,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "delay", label: "Delay (ms)", type: "number", required: true },
    ],
  },
  {
    type: "loop",
    label: "Loop",
    description: "Iterate over array",
    icon: Repeat,
    category: "logic",
    color: categoryColors.logic,
    inputs: 1,
    outputs: 2,
    outputLabels: ["Item", "Done"],
    configFields: [
      { name: "arrayPath", label: "Array Path", type: "text", required: true },
    ],
  },

  // ===== MEMORY =====
  {
    type: "set-variable",
    label: "Set Var",
    description: "Store value in memory",
    icon: Variable,
    category: "memory",
    color: categoryColors.memory,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "value", label: "Value", type: "text", required: true },
    ],
  },
  {
    type: "javascript",
    label: "JS Code",
    description: "Run custom script",
    icon: Code,
    category: "memory",
    color: categoryColors.memory,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "code", label: "JavaScript", type: "textarea", required: true },
    ],
  },
  {
    type: "transform",
    label: "Transform",
    description: "Map data structure",
    icon: Shuffle,
    category: "memory",
    color: categoryColors.memory,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "mapping", label: "JSON Map", type: "textarea", required: true },
    ],
  },

  // ===== BRAIN =====
  {
    type: "openai",
    label: "OpenAI",
    description: "AI text generation",
    icon: Brain,
    category: "brain",
    color: categoryColors.brain,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "prompt", label: "Prompt", type: "textarea", required: true },
      {
        name: "model",
        label: "Model",
        type: "select",
        options: [
          { value: "gpt-4", label: "GPT-4" },
          { value: "gpt-3.5-turbo", label: "GPT-3.5" },
        ],
      },
    ],
  },
  {
    type: "github",
    label: "GitHub",
    description: "GitHub API actions",
    icon: Github,
    category: "brain",
    color: categoryColors.brain,
    inputs: 1,
    outputs: 1,
    configFields: [
      {
        name: "action",
        label: "Action",
        type: "select",
        options: [
          { value: "create-issue", label: "Create Issue" },
          { value: "get-repo", label: "Get Repository" },
        ],
      },
      {
        name: "repo",
        label: "Repo (owner/repo)",
        type: "text",
        required: true,
      },
      { name: "token", label: "PAT Token", type: "text", required: true },
    ],
  },
  {
    type: "slack",
    label: "Slack",
    description: "Send Slack message",
    icon: MessageSquare,
    category: "brain",
    color: categoryColors.brain,
    inputs: 1,
    outputs: 1,
    configFields: [
      { name: "channel", label: "Channel", type: "text", required: true },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
  {
    type: "google-sheets",
    label: "Sheets",
    description: "Read/Write spreadsheets",
    icon: Sheet,
    category: "brain",
    color: categoryColors.brain,
    inputs: 1,
    outputs: 1,
    configFields: [
      {
        name: "spreadsheetId",
        label: "Sheet ID",
        type: "text",
        required: true,
      },
      { name: "range", label: "Range", type: "text" },
    ],
  },
];

// Helper to get nodes by category
export const getNodesByCategory = (
  category: NodeCategory,
): NodeTypeConfig[] => {
  return nodeRegistry.filter((node) => node.category === category);
};

// Helper to get node config by type
export const getNodeConfig = (type: string): NodeTypeConfig | undefined => {
  return nodeRegistry.find((node) => node.type === type);
};

// All categories in display order
export const categories: NodeCategory[] = [
  "brain",
  "automation",
  "logic",
  "memory",
  "interface",
];
