import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { VaccineRequest } from "../types/vaccine.types";

/**
 * Retrieves pending vaccine requests for admin review.
 * @returns the pending requests
 */
export const getVaccineRequests = async (): Promise<ApiResponse<VaccineRequest[]>> => {
  const response = await axiosInstance.get("/api/vaccines/requests");
  return response.data;
};
