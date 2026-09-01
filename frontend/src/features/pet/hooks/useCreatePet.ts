import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPet } from "../api/create-pet";
import { toast } from "react-hot-toast";

/**
 * Hook to create a new pet using React Query's useMutation.
 * @returns the mutation result containing the createPet function and the mutation status.
 */
export const useCreatePet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPet,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["pets"] }); // Invalidate the "pets" query to refetch the list of pets
      toast("Pet created successfully!");
    },
    onError: (error) => {
      toast("Failed to create pet. Please try again.");
      //   console.log(error.response);
    },
  });
};
