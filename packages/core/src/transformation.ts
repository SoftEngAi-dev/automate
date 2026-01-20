import { EdgeDefinition, NodeDefinition } from "@workflow-platform/shared";

export const getOutgoers = (
  nodeId: string,
  nodes: NodeDefinition[],
  edges: EdgeDefinition[],
): NodeDefinition[] => {
  const outgoerIds = edges
    .filter((e) => e.source === nodeId)
    .map((e) => e.target);
  return nodes.filter((n) => outgoerIds.includes(n.id));
};

export const getIncomers = (
  nodeId: string,
  nodes: NodeDefinition[],
  edges: EdgeDefinition[],
): NodeDefinition[] => {
  const incomerIds = edges
    .filter((e) => e.target === nodeId)
    .map((e) => e.source);
  return nodes.filter((n) => incomerIds.includes(n.id));
};

export const getConnectedEdges = (
  nodes: NodeDefinition[],
  edges: EdgeDefinition[],
): EdgeDefinition[] => {
  const nodeIds = nodes.map((n) => n.id);
  return edges.filter(
    (e) => nodeIds.includes(e.source) || nodeIds.includes(e.target),
  );
};
