import { WorkflowDefinition, NodeDefinition } from "@workflow-platform/shared";
import { getNodeDefinition } from "./registry";

export interface ValidationError {
  nodeId?: string;
  edgeId?: string;
  message: string;
  type: "error" | "warning";
}

export class WorkflowValidator {
  static validate(definition: WorkflowDefinition): ValidationError[] {
    const errors: ValidationError[] = [];

    // validate nodes
    definition.nodes.forEach((node) => {
      const nodeErrors = this.validateNode(node);
      errors.push(...nodeErrors);
    });

    // validate edges
    definition.edges.forEach((edge) => {
      const sourceExists = definition.nodes.some((n) => n.id === edge.source);
      const targetExists = definition.nodes.some((n) => n.id === edge.target);
      if (!sourceExists) {
        errors.push({
          edgeId: edge.id,
          message: `Source node ${edge.source} not found`,
          type: "error",
        });
      }
      if (!targetExists) {
        errors.push({
          edgeId: edge.id,
          message: `Target node ${edge.target} not found`,
          type: "error",
        });
      }
    });

    return errors;
  }

  static validateNode(node: NodeDefinition): ValidationError[] {
    const errors: ValidationError[] = [];
    const nodeType = node.data.nodeType;

    if (!nodeType) {
      errors.push({
        nodeId: node.id,
        message: "Node type is missing",
        type: "error",
      });
      return errors;
    }

    const def = getNodeDefinition(nodeType);

    if (!def) {
      errors.push({
        nodeId: node.id,
        message: `Unknown node type: ${nodeType}`,
        type: "error",
      });
      return errors;
    }

    if (def.configFields) {
      def.configFields.forEach((field) => {
        if (field.required) {
          const value = node.data.config?.[field.name];
          if (value === undefined || value === null || value === "") {
            errors.push({
              nodeId: node.id,
              message: `Missing required field: ${field.label}`,
              type: "error",
            });
          }
        }
      });
    }

    return errors;
  }
}
