import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { VaccineDraft, ProcessedVaccineRequest, VaccineRequestDecision } from "../types/vaccine.types";

/**
 * Adds a reviewed request to the vaccine catalog.
 * @param param0 the request ID and reviewed vaccine details
 * @returns the processed vaccine
 */
export const processVaccineRequest = async ({ vaccineId, payload }: { vaccineId: string; payload: VaccineDraft & { decision: VaccineRequestDecision } }): Promise<ApiResponse<ProcessedVaccineRequest>> => {
  const response = await axiosInstance.post(`/api/vaccines/requests/${vaccineId}/process`, payload);
  return response.data;
};
