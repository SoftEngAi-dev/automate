import { api as axiosApi } from "./api-client";
import {
  CreateWorkflowRequest,
  UpdateWorkflowRequest,
} from "@workflow-platform/shared";

export const api = {
  getWorkflows: async () => {
    const { data } = await axiosApi.get("/workflows");
    return data;
  },

  getWorkflow: async (id: string) => {
    const { data } = await axiosApi.get(`/workflows/${id}`);
    return data;
  },

  createWorkflow: async (data: CreateWorkflowRequest) => {
    const { data: response } = await axiosApi.post("/workflows", data);
    return response;
  },

  updateWorkflow: async (id: string, data: UpdateWorkflowRequest) => {
    const { data: response } = await axiosApi.patch(`/workflows/${id}`, data);
    return response;
  },

  deleteWorkflow: async (id: string) => {
    const { data } = await axiosApi.delete(`/workflows/${id}`);
    return data;
  },

  triggerWorkflow: async (id: string, input: Record<string, unknown> = {}) => {
    const { data } = await axiosApi.post(`/workflows/${id}/execute`, input);
    return data;
  },

  getRuns: async (id: string) => {
    const { data } = await axiosApi.get(`/workflows/${id}/runs`);
    return data;
  },
};
