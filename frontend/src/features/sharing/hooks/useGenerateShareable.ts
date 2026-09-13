import { useMutation } from "@tanstack/react-query";
import { generateShareable } from "../api/generate-shareable";

/**
 * Hook to generate a shareable link for a pet's records or overview.
 * @returns the mutation object containing the mutation function and status
 */
export const useGenerateShareable = () => {
  return useMutation({
    mutationFn: generateShareable,
    onSuccess: (data) => {},
    onError: (error: any) => {
      console.log(error.response);
    },
  });
};
