import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { rejectUser } from "../api/reject-user";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to reject a user by their ID. It uses React Query's useMutation to handle the rejection process.
 * On successful rejection, it displays a toast notification and navigates back to the verifications page.
 * @param userId the ID of the user to be rejected.
 * @returns the mutation object from useMutation, which includes methods and state for the rejection process.
 */
export const useReject = (userId: string) => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (rejectionReason: string) => rejectUser(userId, rejectionReason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast("User has been rejected.");
      navigate("/verifications");
    },
  });
};
