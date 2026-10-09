import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { ManagedVaccine, VaccinePayload } from "../types/vaccine.types";

/**
 * Creates a new vaccine by sending a POST request to the backend API.
 * @param payload the vaccine details to be sent in the request body.
 * @returns the response data from the backend API after creating the vaccine.
 */
export const createVaccine = async (
  payload: VaccinePayload,
): Promise<ApiResponse<ManagedVaccine>> => {
  const response = await axiosInstance.post("/api/vaccines", payload);
  return response.data;
};
