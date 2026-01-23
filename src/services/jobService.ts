import { api } from "../lib/axios";
import type { JobDescription } from "../types";
import { USE_MOCK_API } from "../config/api.config";
import { mockJob, mockJobs, mockDelay } from "../mocks";

interface CreateJobRequest {
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
}

export const jobService = {
  createJob: async (data: CreateJobRequest): Promise<JobDescription> => {
    if (USE_MOCK_API) {
      await mockDelay(1000);
      return {
        ...data,
        id: `job-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
    }
    const response = await api.post("/job", data);
    return response.data;
  },

  getJobs: async (): Promise<JobDescription[]> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return mockJobs;
    }
    const response = await api.get("/job");
    return response.data;
  },

  getJobById: async (id: string): Promise<JobDescription> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return { ...mockJob, id };
    }
    const response = await api.get(`/job/${id}`);
    return response.data;
  },

  updateJob: async (
    id: string,
    data: Partial<CreateJobRequest>,
  ): Promise<JobDescription> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return { ...mockJob, ...data, id };
    }
    const response = await api.put(`/job/${id}`, data);
    return response.data;
  },

  deleteJob: async (id: string): Promise<void> => {
    if (USE_MOCK_API) {
      await mockDelay(500);
      return;
    }
    await api.delete(`/job/${id}`);
  },

  getLatestJob: async (): Promise<JobDescription> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return mockJob;
    }
    const response = await api.get("/job/latest");
    return response.data;
  },
};
