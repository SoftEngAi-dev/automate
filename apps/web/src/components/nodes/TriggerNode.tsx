import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap } from 'lucide-react';

export interface TriggerNodeData {
    label: string;
    type: 'trigger';
    config?: {
        triggerType?: 'http' | 'schedule' | 'webhook' | 'manual';
        [key: string]: unknown;
    };
}

const TriggerNode = memo(({ data, selected }: NodeProps<TriggerNodeData>) => {
    return (
        <div
            className={`trigger-node ${selected ? 'selected' : ''}`}
            style={{
                background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
                borderRadius: '12px',
                padding: '12px 16px',
                minWidth: '150px',
                boxShadow: selected
                    ? '0 0 20px rgba(124, 58, 237, 0.5)'
                    : '0 4px 12px rgba(0, 0, 0, 0.3)',
                border: selected ? '2px solid #a855f7' : '2px solid transparent',
                transition: 'all 0.2s ease',
            }}
        >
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
                    <Zap size={16} />
                </div>
                <div>
                    <div style={{ fontSize: '10px', opacity: 0.8, textTransform: 'uppercase' }}>
                        Trigger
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
                    background: '#a855f7',
                    width: '12px',
                    height: '12px',
                    border: '2px solid #fff',
                }}
            />
        </div>
    );
});

TriggerNode.displayName = 'TriggerNode';

export default TriggerNode;
