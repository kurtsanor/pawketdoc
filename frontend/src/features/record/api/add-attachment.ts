import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { AddAttachmentPayload } from "../types/record.types";

/**
 * Adds an attachment to a specific record by its ID.
 * @param recordId The ID of the record to which the attachment will be added.
 * @param file The file to be attached to the record.
 * @returns A promise that resolves to an ApiResponse containing the result of the operation.
 */
export const addRecordAttachment = async (
  payload: AddAttachmentPayload,
): Promise<ApiResponse<any>> => {
  const response = await axiosInstance.post(
    `/api/records/${payload.recordId}/attachments`,
    payload.files,
  );
  return response.data;
};
