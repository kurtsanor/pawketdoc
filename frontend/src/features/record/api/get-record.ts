import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Record } from "@/features/record/types/record.types";

/**
 * Retrieves a record by its ID from the backend API.
 * @param recordId the ID of the record to retrieve
 * @returns the record data if successful, otherwise throws an error
 */
export const getRecordById = async (
  recordId: string,
): Promise<ApiResponse<Record>> => {
  const response = await axiosInstance.get(`/api/records/${recordId}`);
  return response.data;
};
