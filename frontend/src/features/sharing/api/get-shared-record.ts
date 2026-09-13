import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Record } from "@/features/record/types/record.types";

/**
 * Retrieves a shared record using the provided sharing token and record ID.
 * @param token the sharing token used to access the shared record
 * @param recordId the ID of the record to retrieve
 * @returns the shared record data if successful, otherwise throws an error
 */
export const getSharedRecord = async (
  token: string,
  recordId: string,
): Promise<ApiResponse<Record>> => {
  const response = await axiosInstance.get(
    `/api/shares/${token}/records/${recordId}`,
  );
  return response.data;
};
