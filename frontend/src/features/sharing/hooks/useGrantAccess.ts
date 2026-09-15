import { useMutation } from "@tanstack/react-query";
import { grantAccess } from "../api/grant-access";
import toast from "react-hot-toast";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to grant vets access to a pet
 * @param petId the id of the pet
 * @param userId the id of the vet to grant access to
 * @returns useMutation's states eg., data, isPending, etc.
 */
export const useGrantAccess = () => {
  return useMutation({
    mutationFn: grantAccess,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["access"] });
      toast("User has been granted access");
    },
    onError: (error: any) => {
      toast("There was problem granting access");
      console.log(error.response);
    },
  });
};
