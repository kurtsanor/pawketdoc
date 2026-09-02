import { useMutation } from "@tanstack/react-query";
import { updatePetById } from "../api/update-pet";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to update a pet's information using React Query's useMutation.
 * @returns the mutation object containing methods and state for the update operation.
 */
export const useUpdatePet = () => {
  return useMutation({
    mutationFn: updatePetById,
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["pet", variables.petId], data);
      queryClient.invalidateQueries({
        queryKey: ["pet"],
        refetchType: "active",
      });
      toast("Pet updated successfully!");
    },
    onError: (error: any) => {
      console.log(error.response);
      toast("Failed to update pet.");
    },
  });
};
