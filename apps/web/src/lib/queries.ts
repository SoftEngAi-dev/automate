import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api-client";
import {
  Workflow,
  WorkflowRun,
  CreateWorkflowRequest,
  UpdateWorkflowRequest,
  ExecuteWorkflowResponse,
} from "@workflow-platform/shared";

// Query Keys
export const CACHE_KEYS = {
  WORKFLOWS: "workflows",
  WORKFLOW: (id: string) => ["workflows", id],
  RUNS: "runs",
  RUN: (id: string) => ["runs", id],
  WORKFLOW_RUNS: (workflowId: string) => ["workflows", workflowId, "runs"],
};

// --- Workflows ---

export const useWorkflows = () => {
  return useQuery<Workflow[]>([CACHE_KEYS.WORKFLOWS], async () => {
    const { data } = await api.get("/workflows");
    return data;
  });
};

export const useWorkflow = (id: string | null) => {
  return useQuery<Workflow>(
    CACHE_KEYS.WORKFLOW(id!),
    async () => {
      const { data } = await api.get(`/workflows/${id}`);
      return data;
    },
    {
      enabled: !!id,
    },
  );
};

export const useCreateWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async (workflow: CreateWorkflowRequest) => {
      const { data } = await api.post("/workflows", workflow);
      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries([CACHE_KEYS.WORKFLOWS]);
      },
    },
  );
};

export const useUpdateWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async ({ id, data }: { id: string; data: UpdateWorkflowRequest }) => {
      const response = await api.patch(`/workflows/${id}`, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries([CACHE_KEYS.WORKFLOWS]);
        queryClient.invalidateQueries(CACHE_KEYS.WORKFLOW(data.id));
      },
    },
  );
};

export const useDeleteWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async (id: string) => {
      await api.delete(`/workflows/${id}`);
      return id;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries([CACHE_KEYS.WORKFLOWS]);
      },
    },
  );
};

// --- Execution ---

export const useExecuteWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async ({ id, input }: { id: string; input?: any }) => {
      const { data } = await api.post<ExecuteWorkflowResponse>(
        `/workflows/${id}/execute`,
        input || {},
      );
      return data;
    },
    {
      onSuccess: (_, { id }) => {
        queryClient.invalidateQueries(CACHE_KEYS.WORKFLOW_RUNS(id));
      },
    },
  );
};

// --- Runs ---

export const useWorkflowRuns = (workflowId: string | null) => {
  return useQuery<WorkflowRun[]>(
    CACHE_KEYS.WORKFLOW_RUNS(workflowId!),
    async () => {
      const { data } = await api.get(`/workflows/${workflowId}/runs`);
      return data;
    },
    {
      enabled: !!workflowId,
      refetchInterval: 5000, // Polling fallback if socket fails
    },
  );
};

export const useRun = (runId: string | null) => {
  return useQuery<WorkflowRun>(
    CACHE_KEYS.RUN(runId!),
    async () => {
      const { data } = await api.get(`/runs/${runId}`);
      return data;
    },
    {
      enabled: !!runId,
    },
  );
};
