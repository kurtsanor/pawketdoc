import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";
import { updateVaccine } from "../api/update-vaccine";

/**
 * Hook to update a vaccine, including activating or deactivating it, using React Query's useMutation.
 * @returns the mutation object containing methods and state for the update operation.
 */
export const useUpdateVaccine = () => {
  return useMutation({
    mutationFn: updateVaccine,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["vaccines"] });
      toast(data.message);
    },
    onError: (error: unknown) => {
      const responseMessage = (
        error as { response?: { data?: { message?: string } } }
      ).response?.data?.message;
      toast(responseMessage || "Failed to update vaccine");
    },
  });
};
