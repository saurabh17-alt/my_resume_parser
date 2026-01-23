import { api } from "../lib/axios";
import type { AnalysisResult, AnalysisRequest } from "../types";
import { USE_MOCK_API } from "../config/api.config";
import { mockAnalysis, mockAnalyses, mockDelay } from "../mocks";

export const analysisService = {
  getLatestAnalysis: async (): Promise<AnalysisResult> => {
    if (USE_MOCK_API) {
      await mockDelay(1000);
      return mockAnalysis;
    }
    const response = await api.get("/analysis/latest");
    return response.data;
  },

  getAnalysisById: async (id: string): Promise<AnalysisResult> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return { ...mockAnalysis, id };
    }
    const response = await api.get(`/analysis/${id}`);
    return response.data;
  },

  createAnalysis: async (data: AnalysisRequest): Promise<AnalysisResult> => {
    if (USE_MOCK_API) {
      await mockDelay(1500);
      return {
        ...mockAnalysis,
        id: `analysis-${Date.now()}`,
        resumeId: data.resumeId,
        jobId: data.jobId,
        createdAt: new Date().toISOString(),
      };
    }
    const response = await api.post("/analysis", data);
    return response.data;
  },

  getAllAnalyses: async (): Promise<AnalysisResult[]> => {
    if (USE_MOCK_API) {
      await mockDelay();
      return mockAnalyses;
    }
    const response = await api.get("/analysis");
    return response.data;
  },

  deleteAnalysis: async (id: string): Promise<void> => {
    if (USE_MOCK_API) {
      await mockDelay(500);
      return;
    }
    await api.delete(`/analysis/${id}`);
  },
};
