import type { GetRecordsParams } from "@/features/record/types/record.types";
import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { SharedRecord } from "../types/sharing.types";

/**
 * Retrieves shared records associated with a specific sharing token and optional filters.
 * @param token the sharing token used to access the pet's records
 * @param filters the optional filters for record type and date range
 * @returns the filtered records and sharing expiration date
 */
export const getSharedRecords = async (
  token: string,
  params: Omit<GetRecordsParams, "petId">,
): Promise<ApiResponse<SharedRecord>> => {
  const response = await axiosInstance.get(`/api/shares/${token}/records`, {
    params: params,
  });
  return response.data;
};
