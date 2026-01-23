import { api } from "../lib/axios";
import type { AnalysisResult, AnalysisRequest } from "../types";

export const analysisService = {
  getLatestAnalysis: async (): Promise<AnalysisResult> => {
    const response = await api.get("/analysis/latest");
    return response.data;
  },

  getAnalysisById: async (id: string): Promise<AnalysisResult> => {
    const response = await api.get(`/analysis/${id}`);
    return response.data;
  },

  createAnalysis: async (data: AnalysisRequest): Promise<AnalysisResult> => {
    const response = await api.post("/analysis", data);
    return response.data;
  },

  getAllAnalyses: async (): Promise<AnalysisResult[]> => {
    const response = await api.get("/analysis");
    return response.data;
  },

  deleteAnalysis: async (id: string): Promise<void> => {
    await api.delete(`/analysis/${id}`);
  },
};
