import { useMutation } from "@tanstack/react-query";
import { deleteRecord } from "../api/delete-record";
import { queryClient } from "@/lib/query-client";
import { toast } from "react-hot-toast";

/**
 * Hook to delete a record by its ID.
 * @returns the mutation object that can be used to trigger the deletion and handle its state
 */
export const useDeleteRecord = () => {
  return useMutation({
    mutationFn: deleteRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["records"] });
      toast("Record deleted");
    },
    onError: (error: any) => {
      toast(error.response.data.message || "Failed to delete record");
    },
  });
};
