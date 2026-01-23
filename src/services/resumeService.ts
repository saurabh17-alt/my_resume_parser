import { api } from "../lib/axios";
import type { Resume } from "../types";

export const resumeService = {
  uploadResume: async (file: File): Promise<Resume> => {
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
    const response = await api.get("/resume");
    return response.data;
  },

  getResumeById: async (id: string): Promise<Resume> => {
    const response = await api.get(`/resume/${id}`);
    return response.data;
  },

  deleteResume: async (id: string): Promise<void> => {
    await api.delete(`/resume/${id}`);
  },

  getLatestResume: async (): Promise<Resume> => {
    const response = await api.get("/resume/latest");
    return response.data;
  },
};
