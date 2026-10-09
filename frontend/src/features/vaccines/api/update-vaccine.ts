import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { ManagedVaccine, VaccinePayload } from "../types/vaccine.types";

/**
 * Updates a vaccine by sending a PATCH request to the backend API.
 * @param vaccineId the ID of the vaccine to update.
 * @param payload the vaccine fields to update.
 * @returns the response data from the backend API after updating the vaccine.
 */
export const updateVaccine = async ({
  vaccineId,
  payload,
}: {
  vaccineId: string;
  payload: Partial<VaccinePayload>;
}): Promise<ApiResponse<ManagedVaccine>> => {
  const response = await axiosInstance.patch(
    `/api/vaccines/${vaccineId}`,
    payload,
  );
  return response.data;
};
