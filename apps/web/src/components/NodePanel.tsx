import { useWorkflowStore } from '../store/workflowStore';
import { X, Trash2 } from 'lucide-react';
import { getNodeConfig, categoryColors } from '../lib/nodeRegistry';

export default function NodePanel() {
    const { nodes, selectedNodeId, setSelectedNode, removeNode, updateNodeConfig } =
        useWorkflowStore();

    const selectedNode = nodes.find((n) => n.id === selectedNodeId);

    if (!selectedNode) {
        return (
            <aside className="node-panel empty">
                <div className="panel-placeholder">
                    <p>Select a node to configure</p>
                </div>
            </aside>
        );
    }

    const nodeType = selectedNode.data.nodeType || selectedNode.type || '';
    const nodeConfig = getNodeConfig(nodeType);
    const Icon = nodeConfig?.icon;

    const handleConfigChange = (key: string, value: string | boolean | number) => {
        updateNodeConfig(selectedNode.id, {
            ...selectedNode.data.config,
            [key]: value,
        });
    };

    return (
        <aside className="node-panel">
            <div className="panel-header">
                <h3>Configure Node</h3>
                <button
                    className="close-btn"
                    onClick={() => setSelectedNode(null)}
                    title="Close panel"
                >
                    <X size={18} />
                </button>
            </div>

            <div className="panel-content">
                {/* Node Type Badge */}
                <div className="node-type-header">
                    {Icon && (
                        <div
                            className="node-type-icon"
                            style={{ background: nodeConfig?.color || categoryColors.actions }}
                        >
                            <Icon size={20} color="#fff" />
                        </div>
                    )}
                    <div className="node-type-info">
                        <span className="node-type-label">{nodeConfig?.label || selectedNode.data.label}</span>
                        <span className="node-type-desc">{nodeConfig?.description}</span>
                    </div>
                </div>

                <div className="form-divider" />

                {/* Label Field */}
                <div className="form-group">
                    <label htmlFor="node-label">Display Label</label>
                    <input
                        id="node-label"
                        type="text"
                        value={selectedNode.data.label}
                        onChange={(e) => handleConfigChange('label', e.target.value)}
                        placeholder="Enter node label"
                    />
                </div>

                {/* Dynamic Config Fields */}
                {nodeConfig?.configFields?.map((field) => (
                    <div key={field.name} className="form-group">
                        <label htmlFor={`field-${field.name}`}>
                            {field.label}
                            {field.required && <span className="required">*</span>}
                        </label>

                        {field.type === 'text' && (
                            <input
                                id={`field-${field.name}`}
                                type="text"
                                value={(selectedNode.data.config?.[field.name] as string) || ''}
                                onChange={(e) => handleConfigChange(field.name, e.target.value)}
                                placeholder={field.placeholder}
                            />
                        )}

                        {field.type === 'number' && (
                            <input
                                id={`field-${field.name}`}
                                type="number"
                                value={(selectedNode.data.config?.[field.name] as number) || ''}
                                onChange={(e) => handleConfigChange(field.name, parseFloat(e.target.value))}
                                placeholder={field.placeholder}
                            />
                        )}

                        {field.type === 'textarea' && (
                            <textarea
                                id={`field-${field.name}`}
                                value={(selectedNode.data.config?.[field.name] as string) || ''}
                                onChange={(e) => handleConfigChange(field.name, e.target.value)}
                                placeholder={field.placeholder}
                                rows={4}
                            />
                        )}

                        {field.type === 'select' && (
                            <select
                                id={`field-${field.name}`}
                                value={(selectedNode.data.config?.[field.name] as string) || ''}
                                onChange={(e) => handleConfigChange(field.name, e.target.value)}
                            >
                                <option value="">Select...</option>
                                {field.options?.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        )}

                        {field.type === 'boolean' && (
                            <label className="toggle-label">
                                <input
                                    type="checkbox"
                                    checked={(selectedNode.data.config?.[field.name] as boolean) || false}
                                    onChange={(e) => handleConfigChange(field.name, e.target.checked)}
                                />
                                <span className="toggle-slider" />
                                {field.label}
                            </label>
                        )}
                    </div>
                ))}
            </div>

            <div className="panel-footer">
                <button
                    className="delete-btn"
                    onClick={() => removeNode(selectedNode.id)}
                >
                    <Trash2 size={16} />
                    Delete Node
                </button>
            </div>
        </aside>
    );
}
