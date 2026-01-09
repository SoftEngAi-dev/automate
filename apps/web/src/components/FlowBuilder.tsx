import { useState } from 'react';
import { Plus, Trash2, ArrowDown, Play, GripVertical } from 'lucide-react';
import {
    nodeRegistry,
    categories,
    categoryLabels,
    categoryColors,
    getNodesByCategory,
    type NodeCategory,
    type NodeTypeConfig,
} from '../lib/nodeRegistry';
import { useWorkflowStore, WorkflowNode } from '../store/workflowStore';

interface FlowBuilderProps {
    onSwitchToCanvas: () => void;
}

let stepId = 100;
const getStepId = () => `step_${stepId++}`;

export default function FlowBuilder({ onSwitchToCanvas }: FlowBuilderProps) {
    const { nodes, addNode, removeNode, edges, onConnect } = useWorkflowStore();
    const [showNodePicker, setShowNodePicker] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<NodeCategory | null>(null);

    const addStep = (nodeConfig: NodeTypeConfig) => {
        const yPosition = nodes.length * 150 + 100;
        const newNode: WorkflowNode = {
            id: getStepId(),
            type: nodeConfig.type,
            position: { x: 400, y: yPosition },
            data: {
                label: nodeConfig.label,
                type: nodeConfig.type as 'trigger' | 'action' | 'condition',
                nodeType: nodeConfig.type,
                config: {},
            },
        };
        addNode(newNode);

        // Auto-connect to previous node
        if (nodes.length > 0) {
            const prevNode = nodes[nodes.length - 1];
            onConnect({
                source: prevNode.id,
                target: newNode.id,
                sourceHandle: null,
                targetHandle: null,
            });
        }

        setShowNodePicker(false);
        setSelectedCategory(null);
    };

    const getNodeConfig = (type: string): NodeTypeConfig | undefined => {
        return nodeRegistry.find((n) => n.type === type);
    };

    return (
        <div className="flow-builder">
            <div className="flow-builder-header">
                <h2>Step-by-Step Builder</h2>
                <p>Build your workflow by adding steps in order</p>
                <button className="switch-to-canvas-btn" onClick={onSwitchToCanvas}>
                    <Play size={16} />
                    Switch to Canvas View
                </button>
            </div>

            <div className="flow-builder-steps">
                {nodes.length === 0 ? (
                    <div className="empty-state">
                        <p>No steps yet. Click "Add Step" to begin.</p>
                    </div>
                ) : (
                    nodes.map((node, index) => {
                        const config = getNodeConfig(node.data.nodeType || node.type || '');
                        const Icon = config?.icon;

                        return (
                            <div key={node.id} className="flow-step">
                                <div className="step-number">{index + 1}</div>
                                <div
                                    className="step-card"
                                    style={{ '--step-color': config?.color || '#6b7280' } as React.CSSProperties}
                                >
                                    <div className="step-drag-handle">
                                        <GripVertical size={16} />
                                    </div>
                                    <div
                                        className="step-icon"
                                        style={{ background: config?.color }}
                                    >
                                        {Icon && <Icon size={18} color="#fff" />}
                                    </div>
                                    <div className="step-info">
                                        <span className="step-label">{node.data.label}</span>
                                        <span className="step-type">{config?.description}</span>
                                    </div>
                                    <button
                                        className="step-delete"
                                        onClick={() => removeNode(node.id)}
                                        title="Remove step"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                                {index < nodes.length - 1 && (
                                    <div className="step-connector">
                                        <ArrowDown size={20} />
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}

                {/* Add Step Button */}
                <button
                    className="add-step-btn"
                    onClick={() => setShowNodePicker(!showNodePicker)}
                >
                    <Plus size={20} />
                    Add Step
                </button>

                {/* Node Picker */}
                {showNodePicker && (
                    <div className="node-picker">
                        {selectedCategory === null ? (
                            <>
                                <h3>Select Category</h3>
                                <div className="category-grid">
                                    {categories.map((category) => {
                                        const CategoryIcon = nodeRegistry.find(
                                            (n) => n.category === category
                                        )?.icon;
                                        return (
                                            <button
                                                key={category}
                                                className="category-card"
                                                onClick={() => setSelectedCategory(category)}
                                                style={{ '--cat-color': categoryColors[category] } as React.CSSProperties}
                                            >
                                                <div
                                                    className="category-card-icon"
                                                    style={{ background: categoryColors[category] }}
                                                >
                                                    {CategoryIcon && <CategoryIcon size={20} color="#fff" />}
                                                </div>
                                                <span>{categoryLabels[category]}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="picker-header">
                                    <button
                                        className="back-btn"
                                        onClick={() => setSelectedCategory(null)}
                                    >
                                        ← Back
                                    </button>
                                    <h3>{categoryLabels[selectedCategory]}</h3>
                                </div>
                                <div className="node-grid">
                                    {getNodesByCategory(selectedCategory).map((nodeConfig) => {
                                        const NodeIcon = nodeConfig.icon;
                                        return (
                                            <button
                                                key={nodeConfig.type}
                                                className="node-picker-item"
                                                onClick={() => addStep(nodeConfig)}
                                                style={{ '--node-color': nodeConfig.color } as React.CSSProperties}
                                            >
                                                <div
                                                    className="node-picker-icon"
                                                    style={{ background: nodeConfig.color }}
                                                >
                                                    <NodeIcon size={18} color="#fff" />
                                                </div>
                                                <div className="node-picker-info">
                                                    <span className="node-picker-label">{nodeConfig.label}</span>
                                                    <span className="node-picker-desc">{nodeConfig.description}</span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
