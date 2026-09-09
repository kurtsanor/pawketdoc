import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { GetRecordsParams, PaginatedRecords } from "../types/record.types";

/**
 * Retrieves all records associated with a specific pet by its ID.
 * @param payload An object containing the pet ID and optional query parameters for pagination and filtering.
 * @returns A promise that resolves to the response data containing the records for the specified pet.
 */
export const getRecordsByPetId = async (
  payload: GetRecordsParams,
): Promise<ApiResponse<PaginatedRecords>> => {
  const response = await axiosInstance.get(
    `/api/records/pets/${payload.petId}`,
    { params: payload },
  );
  return response.data;
};
