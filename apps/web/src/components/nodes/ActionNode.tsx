import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Play } from 'lucide-react';

export interface ActionNodeData {
    label: string;
    type: 'action';
    config?: {
        actionType?: 'http' | 'email' | 'database' | 'transform';
        [key: string]: unknown;
    };
}

const ActionNode = memo(({ data, selected }: NodeProps<ActionNodeData>) => {
    return (
        <div
            className={`action-node ${selected ? 'selected' : ''}`}
            style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                borderRadius: '12px',
                padding: '12px 16px',
                minWidth: '150px',
                boxShadow: selected
                    ? '0 0 20px rgba(59, 130, 246, 0.5)'
                    : '0 4px 12px rgba(0, 0, 0, 0.3)',
                border: selected ? '2px solid #60a5fa' : '2px solid transparent',
                transition: 'all 0.2s ease',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                style={{
                    background: '#60a5fa',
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
                    <Play size={16} />
                </div>
                <div>
                    <div style={{ fontSize: '10px', opacity: 0.8, textTransform: 'uppercase' }}>
                        Action
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>
                        {data.label}
                    </div>
                </div>
            </div>
            <Handle
                type="source"
                position={Position.Bottom}
                style={{
                    background: '#60a5fa',
                    width: '12px',
                    height: '12px',
                    border: '2px solid #fff',
                }}
            />
        </div>
    );
});

ActionNode.displayName = 'ActionNode';

export default ActionNode;
