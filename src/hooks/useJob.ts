import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { jobService } from "../services";

interface CreateJobRequest {
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
}

export const useJobs = () => {
  return useQuery({
    queryKey: ["jobs"],
    queryFn: () => jobService.getJobs(),
  });
};

export const useLatestJob = () => {
  return useQuery({
    queryKey: ["job", "latest"],
    queryFn: () => jobService.getLatestJob(),
    retry: false,
  });
};

export const useJobById = (id: string) => {
  return useQuery({
    queryKey: ["job", id],
    queryFn: () => jobService.getJobById(id),
    enabled: !!id,
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateJobRequest) => jobService.createJob(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["job"] });
      toast.success("Job description created successfully!");
    },
    onError: () => {
      toast.error("Failed to create job description. Please try again.");
    },
  });
};

export const useUpdateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateJobRequest>;
    }) => jobService.updateJob(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      toast.success("Job description updated successfully!");
    },
    onError: () => {
      toast.error("Failed to update job description.");
    },
  });
};

export const useDeleteJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => jobService.deleteJob(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      toast.success("Job description deleted successfully!");
    },
    onError: () => {
      toast.error("Failed to delete job description.");
    },
  });
};
