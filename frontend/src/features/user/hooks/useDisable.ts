import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client";
import { disableUser } from "../api/disable";
import toast from "react-hot-toast";

/**
 * Hook to disable a user account by sending a POST request to the server.
 * @returns the trigger to the disable operation and handle its state (loading, error, success).
 */
export const useDisable = () => {
  return useMutation({
    mutationFn: disableUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast("User account disabled successfully!");
    },
    onError: (error: any) => {
      toast(
        error.response.data.message ||
          "Failed to disable user account. Please try again.",
      );
    },
  });
};
