import { useMutation } from "@tanstack/react-query";
import { uploadDocument } from "../api/upload-document";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to handle the upload of a document for a specific pet.
 * @returns the mutation object from React Query, which includes methods and state for the upload operation.
 */
export const useUploadDocument = () => {
  return useMutation({
    mutationFn: uploadDocument,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["documents", variables.petId],
      });
      toast("Document uploaded successfully!");
    },
    onError: (error) => {
      toast("There was an error uploading the document.");
      console.error(error);
    },
  });
};
