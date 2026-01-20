import { useState, useEffect } from "react";
import { Save, FolderOpen, Play, Check, Loader, History } from "lucide-react";
import { useWorkflowStore } from "../store/workflowStore";
import WorkflowListModal from "./WorkflowListModal";
import { RunHistoryPanel } from "./RunHistoryPanel";
import { api } from "../lib/api";

export default function Toolbar() {
  const {
    workflowName,
    setWorkflowName,
    saveWorkflow,
    loadWorkflow,
    isSaving,
    currentWorkflowId,
  } = useWorkflowStore();

  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isTriggering, setIsTriggering] = useState(false);

  useEffect(() => {
    (window as any).saveWorkflow = handleSave;
    (window as any).toggleLoadModal = () => setIsLoadModalOpen(true);
    return () => {
      delete (window as any).saveWorkflow;
      delete (window as any).toggleLoadModal;
    };
  }, [saveWorkflow]);

  useEffect(() => {
    if (saveSuccess) {
      const timer = setTimeout(() => setSaveSuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [saveSuccess]);

  const handleSave = async () => {
    await saveWorkflow();
    setSaveSuccess(true);
  };

  const handleTrigger = async () => {
    if (!currentWorkflowId) return;
    setIsTriggering(true);
    try {
      await api.triggerWorkflow(currentWorkflowId);
      alert("Workflow triggered successfully!");
    } catch (error) {
      console.error("Failed to trigger workflow:", error);
      alert("Failed to trigger workflow");
    } finally {
      setIsTriggering(false);
    }
  };

  return (
    <header className="toolbar">
      <div className="toolbar-left">
        <input
          type="text"
          className="workflow-name-input"
          value={workflowName}
          onChange={(e) => setWorkflowName(e.target.value)}
          placeholder="Enter workflow name..."
        />
      </div>

      <div className="toolbar-actions">
        <button
          className="btn btn-secondary"
          onClick={() => setIsLoadModalOpen(true)}
        >
          <FolderOpen size={18} />
          Load
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => setIsHistoryOpen(true)}
          disabled={!currentWorkflowId}
        >
          <History size={18} />
          History
        </button>

        <button
          className="btn btn-primary"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <Loader size={18} className="animate-spin" />
          ) : saveSuccess ? (
            <Check size={18} />
          ) : (
            <Save size={18} />
          )}
          {isSaving ? "Saving..." : saveSuccess ? "Saved!" : "Save"}
        </button>

        {currentWorkflowId && (
          <button
            className="btn btn-primary"
            onClick={handleTrigger}
            disabled={isTriggering}
            style={{ background: "var(--accent-green)" }}
          >
            {isTriggering ? (
              <Loader size={18} className="animate-spin" />
            ) : (
              <Play size={18} />
            )}
            {isTriggering ? "Triggering..." : "Trigger"}
          </button>
        )}
      </div>

      {isLoadModalOpen && (
        <WorkflowListModal
          onClose={() => setIsLoadModalOpen(false)}
          onLoad={(workflow) => {
            loadWorkflow(workflow.id);
            setIsLoadModalOpen(false);
          }}
        />
      )}

      {isHistoryOpen && (
        <RunHistoryPanel
          workflowId={currentWorkflowId}
          onClose={() => setIsHistoryOpen(false)}
        />
      )}
    </header>
  );
}
