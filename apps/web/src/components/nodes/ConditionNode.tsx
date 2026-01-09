import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { GitBranch } from 'lucide-react';

export interface ConditionNodeData {
    label: string;
    type: 'condition';
    config?: {
        condition?: string;
        [key: string]: unknown;
    };
}

const ConditionNode = memo(({ data, selected }: NodeProps<ConditionNodeData>) => {
    return (
        <div
            className={`condition-node ${selected ? 'selected' : ''}`}
            style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                borderRadius: '12px',
                padding: '12px 16px',
                minWidth: '150px',
                boxShadow: selected
                    ? '0 0 20px rgba(245, 158, 11, 0.5)'
                    : '0 4px 12px rgba(0, 0, 0, 0.3)',
                border: selected ? '2px solid #fbbf24' : '2px solid transparent',
                transition: 'all 0.2s ease',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                style={{
                    background: '#fbbf24',
                    width: '12px',
                    height: '12px',
                    border: '2px solid #fff',
                }}
            />
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#fff',
                }}
            >
                <div
                    style={{
                        background: 'rgba(255,255,255,0.2)',
                        borderRadius: '6px',
                        padding: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <GitBranch size={16} />
                </div>
                <div>
                    <div style={{ fontSize: '10px', opacity: 0.8, textTransform: 'uppercase' }}>
                        Condition
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>
                        {data.label}
                    </div>
                </div>
            </div>
            {/* True branch */}
            <Handle
                type="source"
                position={Position.Bottom}
                id="true"
                style={{
                    background: '#10b981',
                    width: '12px',
                    height: '12px',
                    border: '2px solid #fff',
                    left: '30%',
                }}
            />
            {/* False branch */}
            <Handle
                type="source"
                position={Position.Bottom}
                id="false"
                style={{
                    background: '#ef4444',
                    width: '12px',
                    height: '12px',
                    border: '2px solid #fff',
                    left: '70%',
                }}
            />
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '8px',
                    fontSize: '10px',
                    color: 'rgba(255,255,255,0.7)',
                }}
            >
                <span style={{ marginLeft: '10px' }}>✓</span>
                <span style={{ marginRight: '10px' }}>✗</span>
            </div>
        </div>
    );
});

ConditionNode.displayName = 'ConditionNode';

export default ConditionNode;
