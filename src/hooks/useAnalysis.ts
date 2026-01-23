import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { analysisService } from "../services";
import type { AnalysisRequest } from "../types";

export const useLatestAnalysis = () => {
  return useQuery({
    queryKey: ["analysis", "latest"],
    queryFn: () => analysisService.getLatestAnalysis(),
    retry: false,
  });
};

export const useAnalysisById = (id: string) => {
  return useQuery({
    queryKey: ["analysis", id],
    queryFn: () => analysisService.getAnalysisById(id),
    enabled: !!id,
  });
};

export const useAllAnalyses = () => {
  return useQuery({
    queryKey: ["analysis", "all"],
    queryFn: () => analysisService.getAllAnalyses(),
  });
};

export const useCreateAnalysis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AnalysisRequest) => analysisService.createAnalysis(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["analysis"] });
      toast.success("Analysis created successfully!");
    },
    onError: () => {
      toast.error("Failed to create analysis. Please try again.");
    },
  });
};

export const useDeleteAnalysis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => analysisService.deleteAnalysis(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["analysis"] });
      toast.success("Analysis deleted successfully!");
    },
    onError: () => {
      toast.error("Failed to delete analysis.");
    },
  });
};
