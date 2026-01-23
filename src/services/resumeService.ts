import { api } from "../lib/axios";
import type { Resume } from "../types";
import { USE_MOCK_API } from "../config/api.config";
import { mockResume, mockResumes, mockDelay } from "../mocks";

export const resumeService = {
  uploadResume: async (file: File): Promise<Resume> => {
    if (USE_MOCK_API) {
      await mockDelay(1200);
      return {
        ...mockResume,
        id: `resume-${Date.now()}`,
        fileName: file.name,
        uploadedAt: new Date().toISOString(),
      };
    }
    const formData = new FormData();
    formData.append("resume", file);

    const response = await api.post("/resume/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  getResumes: async (): Promise<Resume[]> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return mockResumes;
    }
    const response = await api.get("/resume");
    return response.data;
  },

  getResumeById: async (id: string): Promise<Resume> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return { ...mockResume, id };
    }
    const response = await api.get(`/resume/${id}`);
    return response.data;
  },

  deleteResume: async (id: string): Promise<void> => {
    if (USE_MOCK_API) {
      await mockDelay(500);
      return;
    }
    await api.delete(`/resume/${id}`);
  },

  getLatestResume: async (): Promise<Resume> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return mockResume;
    }
    const response = await api.get("/resume/latest");
    return response.data;
  },
};
