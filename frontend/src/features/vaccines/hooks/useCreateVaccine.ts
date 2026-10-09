import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";
import { createVaccine } from "../api/create-vaccine";

/**
 * Hook to create a new vaccine using React Query's useMutation.
 * @returns the mutation object containing methods and state for the create operation.
 */
export const useCreateVaccine = () => {
  return useMutation({
    mutationFn: createVaccine,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["vaccines"] });
      toast(data.message);
    },
    onError: (error: unknown) => {
      const responseMessage = (
        error as { response?: { data?: { message?: string } } }
      ).response?.data?.message;
      toast(responseMessage || "Failed to create vaccine");
    },
  });
};
