import type { AttachmentResponse } from "@/features/record/types/record.types";
import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves the download URL for a specific document by its ID from the backend API.
 * @param documentId the ID of the document to retrieve the download URL for
 * @returns the download URL for the document if successful, otherwise throws an error
 */
export const getDocumentById = async (
  documentId: string,
): Promise<ApiResponse<AttachmentResponse>> => {
  const response = await axiosInstance.get(
    `/api/documents/${documentId}/download`,
  );
  return response.data;
};
