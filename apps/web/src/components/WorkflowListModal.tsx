import { useState, useEffect } from 'react';
import { X, Loader2, Workflow } from 'lucide-react';
import { api } from '../lib/api';
import { useWorkflowStore } from '../store/workflowStore';

interface WorkflowListModalProps {
    onClose: () => void;
}

export default function WorkflowListModal({ onClose }: WorkflowListModalProps) {
    const [workflows, setWorkflows] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { loadWorkflow, isLoading } = useWorkflowStore();

    useEffect(() => {
        fetchWorkflows();
    }, []);

    const fetchWorkflows = async () => {
        setLoading(true);
        try {
            const data = await api.getWorkflows();
            setWorkflows(data);
        } catch (error) {
            console.error('Failed to fetch workflows:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLoad = async (id: string) => {
        await loadWorkflow(id);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Load Workflow</h3>
                    <button className="close-btn" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body">
                    {loading ? (
                        <div className="flex justify-center p-8">
                            <Loader2 size={32} className="animate-spin text-purple-500" />
                        </div>
                    ) : workflows.length === 0 ? (
                        <div className="text-center p-8 text-gray-500">
                            No workflows found. Create and save one first!
                        </div>
                    ) : (
                        <div className="workflow-list">
                            {workflows.map((wf) => (
                                <div
                                    key={wf.id}
                                    className="workflow-item"
                                    onClick={() => handleLoad(wf.id)}
                                >
                                    <div className="workflow-item-info">
                                        <div className="flex items-center gap-2">
                                            <Workflow size={14} className="text-purple-500" />
                                            <span className="workflow-item-name">{wf.name}</span>
                                        </div>
                                        <span className="workflow-item-date">
                                            Last updated: {new Date(wf.updatedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {wf.definition.nodes?.length || 0} nodes
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {isLoading && (
                    <div className="modal-overlay">
                        <Loader2 size={48} className="animate-spin text-white" />
                    </div>
                )}
            </div>
        </div>
    );
}
