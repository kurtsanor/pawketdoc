import { useMutation } from "@tanstack/react-query";
import { verifyUser } from "../api/verify-user";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to verify a user by their ID. It uses React Query's useMutation to handle the verification process.
 * On successful verification, it displays a toast notification and navigates back to the verifications page.
 * @param userId the ID of the user to be verified.
 * @returns the mutation object from useMutation, which includes methods and state for the verification process.
 */
export const useVerify = (userId: string) => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: () => verifyUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users", userId] });
      toast("User is now verified!");
      navigate("/verifications");
    },
  });
};
