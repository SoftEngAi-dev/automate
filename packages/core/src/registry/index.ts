import { nodeDefinitions } from "./definitions";
import { NodeTypeDefinition, NodeCategory } from "./types";

export * from "./types";
export * from "./definitions";

export const getNodeDefinition = (
  type: string,
): NodeTypeDefinition | undefined => {
  return nodeDefinitions.find((node) => node.type === type);
};

export const getNodesByCategory = (
  category: NodeCategory,
): NodeTypeDefinition[] => {
  return nodeDefinitions.filter((node) => node.category === category);
};

export const getAllNodeTypes = (): string[] => {
  return nodeDefinitions.map((node) => node.type);
};
