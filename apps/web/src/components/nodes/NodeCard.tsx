import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { getNodeConfig, categoryColors, type NodeCategory } from '../../lib/nodeRegistry';

export interface NodeCardData {
    label: string;
    nodeType: string;
    config?: Record<string, unknown>;
}

const NodeCard = memo(({ data, selected, id }: NodeProps<NodeCardData>) => {
    const nodeConfig = getNodeConfig(data.nodeType);

    if (!nodeConfig) {
        return <div>Unknown node type: {data.nodeType}</div>;
    }

    const Icon = nodeConfig.icon;
    const color = nodeConfig.color;
    const category = nodeConfig.category;

    // Calculate handle positions for multiple outputs
    const getOutputHandleStyle = (index: number, total: number) => {
        if (total === 1) {
            return { left: '50%' };
        }
        const percentage = ((index + 1) / (total + 1)) * 100;
        return { left: `${percentage}%` };
    };

    // Calculate handle positions for multiple inputs
    const getInputHandleStyle = (index: number, total: number) => {
        if (total === 1) {
            return { left: '50%' };
        }
        const percentage = ((index + 1) / (total + 1)) * 100;
        return { left: `${percentage}%` };
    };

    return (
        <div
            className={`node-card ${selected ? 'selected' : ''}`}
            data-category={category}
            style={{
                '--node-color': color,
                '--node-color-light': `${color}40`,
            } as React.CSSProperties}
        >
            {/* Input handles */}
            {Array.from({ length: nodeConfig.inputs }).map((_, index) => (
                <Handle
                    key={`input-${index}`}
                    type="target"
                    position={Position.Top}
                    id={`input-${index}`}
                    style={{
                        ...getInputHandleStyle(index, nodeConfig.inputs),
                        background: color,
                        width: '12px',
                        height: '12px',
                        border: '2px solid #fff',
                    }}
                />
            ))}

            <div className="node-card-content">
                <div className="node-icon-wrapper" style={{ background: color }}>
                    <Icon size={18} color="#fff" />
                </div>
                <div className="node-info">
                    <span className="node-category-label">{getCategoryLabel(category)}</span>
                    <span className="node-label">{data.label}</span>
                </div>
            </div>

            {/* Output handles */}
            {Array.from({ length: nodeConfig.outputs }).map((_, index) => (
                <Handle
                    key={`output-${index}`}
                    type="source"
                    position={Position.Bottom}
                    id={nodeConfig.outputLabels?.[index]?.toLowerCase() || `output-${index}`}
                    style={{
                        ...getOutputHandleStyle(index, nodeConfig.outputs),
                        background: nodeConfig.outputs > 1
                            ? (index === 0 ? '#10b981' : index === nodeConfig.outputs - 1 ? '#ef4444' : color)
                            : color,
                        width: '12px',
                        height: '12px',
                        border: '2px solid #fff',
                    }}
                />
            ))}

            {/* Output labels for multi-output nodes */}
            {nodeConfig.outputs > 1 && nodeConfig.outputLabels && (
                <div className="node-output-labels">
                    {nodeConfig.outputLabels.map((label, index) => (
                        <span
                            key={label}
                            className="output-label"
                            style={{
                                left: `${((index + 1) / (nodeConfig.outputs + 1)) * 100}%`,
                            }}
                        >
                            {label}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
});

function getCategoryLabel(category: NodeCategory): string {
    const labels: Record<NodeCategory, string> = {
        triggers: 'Trigger',
        actions: 'Action',
        logic: 'Logic',
        data: 'Data',
        integrations: 'Integration',
    };
    return labels[category];
}

NodeCard.displayName = 'NodeCard';

export default NodeCard;
