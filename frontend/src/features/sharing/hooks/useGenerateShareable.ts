import { useMutation } from "@tanstack/react-query";
import { generateShareable } from "../api/generate-shareable";
import toast from "react-hot-toast";

/**
 * Hook to generate a shareable link for a pet's records or overview.
 * @returns the mutation object containing the mutation function and status
 */
export const useGenerateShareable = () => {
  return useMutation({
    mutationFn: generateShareable,
    onSuccess: (data) => {
      toast("Shareable link generated!");
    },
    onError: (error) => {
      toast("Failed to generate shareable link.");
    },
  });
};
