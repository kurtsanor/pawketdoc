import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";
import { updateRecord } from "../api/update-record";

/**
 * Hook to update a record using React Query's useMutation.
 * @returns the mutation object containing methods and state for the update operation.
 */
export const useUpdateRecord = () => {
  return useMutation({
    mutationFn: updateRecord,
    onSuccess: (response, variables) => {
      if (response.data?._id) {
        console.log(response);
        queryClient.setQueryData(["record", variables.recordId], response);
      }
      queryClient.invalidateQueries({
        queryKey: ["record"],
        refetchType: "active",
      });
      toast("Record updated successfully!");
    },
    onError: (error: unknown) => {
      const responseMessage = (
        error as { response?: { data?: { message?: string } } }
      ).response?.data?.message;
      toast(responseMessage || "Failed to update record");
    },
  });
};
