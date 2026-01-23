import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { resumeService } from "../services";

export const useResumes = () => {
  return useQuery({
    queryKey: ["resumes"],
    queryFn: () => resumeService.getResumes(),
  });
};

export const useLatestResume = () => {
  return useQuery({
    queryKey: ["resume", "latest"],
    queryFn: () => resumeService.getLatestResume(),
    retry: false,
  });
};

export const useResumeById = (id: string) => {
  return useQuery({
    queryKey: ["resume", id],
    queryFn: () => resumeService.getResumeById(id),
    enabled: !!id,
  });
};

export const useUploadResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => resumeService.uploadResume(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
      queryClient.invalidateQueries({ queryKey: ["resume"] });
      toast.success("Resume uploaded successfully!");
    },
    onError: () => {
      toast.error("Failed to upload resume. Please try again.");
    },
  });
};

export const useDeleteResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => resumeService.deleteResume(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
      toast.success("Resume deleted successfully!");
    },
    onError: () => {
      toast.error("Failed to delete resume.");
    },
  });
};
