import { api } from "../lib/axios";
import type { JobDescription } from "../types";

interface CreateJobRequest {
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
}

export const jobService = {
  createJob: async (data: CreateJobRequest): Promise<JobDescription> => {
    const response = await api.post("/job", data);
    return response.data;
  },

  getJobs: async (): Promise<JobDescription[]> => {
    const response = await api.get("/job");
    return response.data;
  },

  getJobById: async (id: string): Promise<JobDescription> => {
    const response = await api.get(`/job/${id}`);
    return response.data;
  },

  updateJob: async (
    id: string,
    data: Partial<CreateJobRequest>,
  ): Promise<JobDescription> => {
    const response = await api.put(`/job/${id}`, data);
    return response.data;
  },

  deleteJob: async (id: string): Promise<void> => {
    await api.delete(`/job/${id}`);
  },

  getLatestJob: async (): Promise<JobDescription> => {
    const response = await api.get("/job/latest");
    return response.data;
  },
};
