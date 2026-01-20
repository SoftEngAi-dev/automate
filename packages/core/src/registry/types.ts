export type NodeCategory =
  | "brain"
  | "automation"
  | "logic"
  | "memory"
  | "interface";

export interface ConfigField {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "number" | "boolean";
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}

export interface NodeTypeDefinition {
  type: string;
  label: string;
  description: string;
  category: NodeCategory;
  inputs: number;
  outputs: number;
  outputLabels?: string[];
  configFields?: ConfigField[];
}
