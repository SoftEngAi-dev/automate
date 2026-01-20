import React, { useEffect } from "react";
import { useWorkflowRuns } from "../lib/queries";
import { socket } from "../lib/api-client";
import { useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";

interface RunHistoryPanelProps {
  workflowId: string | null;
  onClose: () => void;
}

export function RunHistoryPanel({ workflowId, onClose }: RunHistoryPanelProps) {
  const { data: runs, isLoading } = useWorkflowRuns(workflowId);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!workflowId) return;

    // Listen for real-time updates for runs of this workflow
    // Ideally we would subscribe to specific runs, but for now we'll listen to global events
    // or we assume the run list is updated via polling or we invalidate on specific events

    // Simple socket listener to invalidate query on updates
    const handleRunUpdate = () => {
      // In a real app we would check if this run belongs to current workflow
      // For MVP, just invalidate
      queryClient.invalidateQueries(["workflows", workflowId, "runs"]);
    };

    socket.on("run:started", handleRunUpdate);
    socket.on("run:completed", handleRunUpdate);
    socket.on("run:failed", handleRunUpdate);

    return () => {
      socket.off("run:started", handleRunUpdate);
      socket.off("run:completed", handleRunUpdate);
      socket.off("run:failed", handleRunUpdate);
    };
  }, [workflowId, queryClient]);

  if (!workflowId) return null;

  return (
    <div className="fixed right-0 top-16 bottom-0 w-80 bg-[var(--bg-secondary)] border-l border-[var(--border-color)] shadow-xl overflow-y-auto p-4 z-20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Run History</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded p-1"
        >
          ✕
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-4 text-gray-500">Loading runs...</div>
      ) : runs && runs.length > 0 ? (
        <div className="space-y-3">
          {runs.map((run) => (
            <div
              key={run.id}
              className={`p-3 rounded-lg border text-sm ${run.status === "COMPLETED"
                  ? "border-[#10b98140] bg-[#10b98115]"
                  : run.status === "FAILED"
                    ? "border-[#ef444440] bg-[#ef444415]"
                    : run.status === "RUNNING"
                      ? "border-[#3b82f640] bg-[#3b82f615]"
                      : "border-[var(--border-color)] bg-[var(--bg-tertiary)]"
                }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span
                  className={`font-medium ${run.status === "COMPLETED"
                      ? "text-green-800"
                      : run.status === "FAILED"
                        ? "text-red-800"
                        : run.status === "RUNNING"
                          ? "text-[#3b82f6]"
                          : "text-[var(--text-secondary)]"
                    }`}
                >
                  {run.status}
                </span>
                <span className="text-xs text-gray-500">
                  {run.createdAt
                    ? formatDistanceToNow(new Date(run.createdAt), {
                      addSuffix: true,
                    })
                    : ""}
                </span>
              </div>

              <div className="text-xs text-[var(--text-muted)] mb-2">
                ID: {run.id.slice(0, 8)}
              </div>

              {run.output && (
                <div className="mt-2 text-xs">
                  <div className="font-medium text-gray-700 mb-1">Output:</div>
                  <pre className="bg-[var(--bg-primary)] p-2 rounded overflow-x-auto text-[var(--text-secondary)]">
                    {JSON.stringify(run.output, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          No runs found for this workflow.
        </div>
      )}
    </div>
  );
}
