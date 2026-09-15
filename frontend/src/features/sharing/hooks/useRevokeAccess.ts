import { useMutation } from "@tanstack/react-query";
import { revokeAccess } from "../api/revoke-access";
import toast from "react-hot-toast";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to revoke a vet's access to a pet.
 * @returns the mutation result for revoking access, including the mutation function and status.
 */
export const useRevokeAccess = () => {
  return useMutation({
    mutationFn: revokeAccess,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["access"] });
      toast("Vet access revoked");
    },
    onError: (error: any) => {
      toast.error("Failed to revoke access");
      console.log(error.response);
    },
  });
};
