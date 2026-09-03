import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { PaginatedRecords, Record } from "../types/record.types";

/**
 * Retrieves all records associated with a specific pet by its ID.
 * @param petId The ID of the pet for which to retrieve records.
 * @returns A promise that resolves to the response data containing the records for the specified pet.
 */
export const getRecordsByPetId = async (
  petId: string,
): Promise<ApiResponse<PaginatedRecords>> => {
  const response = await axiosInstance.get(`/api/records/pets/${petId}`);
  return response.data;
};
