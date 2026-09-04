import axiosInstance from "@/lib/axios";
import type {
  AttachmentPayload,
  AttachmentResponse,
} from "../types/record.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves the download URL for a specific attachment of a record by its ID from the backend API.
 * @param payload the payload containing the record ID and attachment ID
 * @returns the download URL for the attachment if successful, otherwise throws an error
 */
export const getAttachmentById = async (
  payload: AttachmentPayload,
): Promise<ApiResponse<AttachmentResponse>> => {
  const response = await axiosInstance.get(
    `/api/records/${payload.recordId}/attachments/${payload.attachmentId}`,
  );
  return response.data;
};
