import { useMutation } from "@tanstack/react-query";
import { addRecordAttachment } from "../api/add-attachment";
import { toast } from "react-hot-toast";

/**
 * Hook for adding an attachment to a specific record by its ID. It uses the `useMutation` hook from React Query to handle the mutation and provides success and error handling.
 * @returns the mutation object returned by `useMutation`, which includes methods and properties for managing the mutation state, such as `mutate`, `isLoading`, `isError`, and `isSuccess`.
 */
export const useAddAttachment = () => {
  return useMutation({
    mutationFn: addRecordAttachment,
    onSuccess: (data) => {
      toast("Attachment added successfully");
    },
    onError: (error: any) => {
      console.log(error.response);
    },
  });
};
