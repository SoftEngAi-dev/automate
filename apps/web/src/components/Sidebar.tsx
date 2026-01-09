import { useState, DragEvent } from 'react';
import { Search, ChevronDown, ChevronRight, Workflow } from 'lucide-react';
import {
    nodeRegistry,
    categories,
    categoryLabels,
    categoryColors,
    categoryIcons,
    type NodeCategory,
    type NodeTypeConfig,
} from '../lib/nodeRegistry';

interface SidebarProps {
    onToggleFlowBuilder?: () => void;
    showFlowBuilder?: boolean;
}

export default function Sidebar({ onToggleFlowBuilder, showFlowBuilder }: SidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedCategories, setExpandedCategories] = useState<Set<NodeCategory>>(
        new Set(categories)
    );

    const toggleCategory = (category: NodeCategory) => {
        setExpandedCategories((prev) => {
            const next = new Set(prev);
            if (next.has(category)) {
                next.delete(category);
            } else {
                next.add(category);
            }
            return next;
        });
    };

    const filteredNodes = nodeRegistry.filter((node) =>
        node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getNodesForCategory = (category: NodeCategory): NodeTypeConfig[] => {
        return filteredNodes.filter((node) => node.category === category);
    };

    const onDragStart = (event: DragEvent<HTMLDivElement>, nodeConfig: NodeTypeConfig) => {
        event.dataTransfer.setData(
            'application/reactflow',
            JSON.stringify({
                type: nodeConfig.type,
                label: nodeConfig.label,
                nodeType: nodeConfig.type,
            })
        );
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <Workflow size={24} />
                <span>Workflow Builder</span>
            </div>

            {/* Mode Toggle */}
            <div className="sidebar-mode-toggle">
                <button
                    className={`mode-btn ${!showFlowBuilder ? 'active' : ''}`}
                    onClick={onToggleFlowBuilder}
                >
                    Canvas
                </button>
                <button
                    className={`mode-btn ${showFlowBuilder ? 'active' : ''}`}
                    onClick={onToggleFlowBuilder}
                >
                    Step Builder
                </button>
            </div>

            {/* Search */}
            <div className="sidebar-search">
                <Search size={16} className="search-icon" />
                <input
                    type="text"
                    placeholder="Search nodes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Categories */}
            <div className="sidebar-content">
                {categories.map((category) => {
                    const categoryNodes = getNodesForCategory(category);
                    const isExpanded = expandedCategories.has(category);
                    const CategoryIcon = categoryIcons[category];

                    if (searchQuery && categoryNodes.length === 0) {
                        return null;
                    }

                    return (
                        <div key={category} className="node-category">
                            <button
                                className="category-header"
                                onClick={() => toggleCategory(category)}
                                style={{ '--category-color': categoryColors[category] } as React.CSSProperties}
                            >
                                <div className="category-left">
                                    <div
                                        className="category-icon"
                                        style={{ background: categoryColors[category] }}
                                    >
                                        <CategoryIcon size={14} color="#fff" />
                                    </div>
                                    <span>{categoryLabels[category]}</span>
                                    <span className="category-count">{categoryNodes.length}</span>
                                </div>
                                {isExpanded ? (
                                    <ChevronDown size={16} />
                                ) : (
                                    <ChevronRight size={16} />
                                )}
                            </button>

                            {isExpanded && (
                                <div className="node-list">
                                    {categoryNodes.map((nodeConfig) => {
                                        const NodeIcon = nodeConfig.icon;
                                        return (
                                            <div
                                                key={nodeConfig.type}
                                                className="node-item"
                                                draggable
                                                onDragStart={(e) => onDragStart(e, nodeConfig)}
                                                style={{ '--accent-color': nodeConfig.color } as React.CSSProperties}
                                                title={nodeConfig.description}
                                            >
                                                <div
                                                    className="node-icon"
                                                    style={{ background: nodeConfig.color }}
                                                >
                                                    <NodeIcon size={14} color="#fff" />
                                                </div>
                                                <div className="node-item-info">
                                                    <span className="node-item-label">{nodeConfig.label}</span>
                                                    <span className="node-item-desc">{nodeConfig.description}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="sidebar-footer">
                <p>{filteredNodes.length} nodes available</p>
            </div>
        </aside>
    );
}
