import { useMutation } from "@tanstack/react-query";
import { enableUser } from "../api/enable";
import { queryClient } from "@/lib/query-client";
import toast from "react-hot-toast";

/**
 * Hook to enable a user account by sending a POST request to the server.
 * @returns the trigger to the enable operation and handle its state (loading, error, success).
 */
export const useEnable = () => {
  return useMutation({
    mutationFn: enableUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast("User account enabled successfully!");
    },
  });
};
