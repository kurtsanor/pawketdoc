import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type {
  GetAllRecordsParams,
  PaginatedRecords,
} from "../types/record.types";

/**
 * Retrieves all records created by the authenticated veterinarian.
 * @param params Query parameters for pagination and filtering.
 * @returns A promise that resolves to the paginated records response.
 */
export const getAllRecords = async (
  params: GetAllRecordsParams,
): Promise<ApiResponse<PaginatedRecords>> => {
  const response = await axiosInstance.get("/api/records", { params });
  return response.data;
};
