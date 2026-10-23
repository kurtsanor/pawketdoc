import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { createRecord } from "../api/create-record";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to create a new record for a pet using React Query's useMutation.
 * @returns the mutation object containing methods and state for the create operation.
 */
export const useCreateRecord = () => {
  return useMutation({
    mutationFn: createRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["records"],
      });
      queryClient.invalidateQueries({
        queryKey: ["all-records"],
      });
      toast("Record created successfully!");
    },
    onError: (error: any) => {
      console.log(error.response);
    },
  });
};
