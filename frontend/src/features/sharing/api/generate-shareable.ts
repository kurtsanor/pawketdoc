import axiosInstance from "@/lib/axios";
import type { GeneratedShareableLink } from "../types/sharing.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Generates a shareable link for a pet's records or overview
 * @param petId the ID of the pet for which to generate a shareable link
 * @returns the response data containing the shareable link and its expiration date
 */
export const generateShareable = async (
  petId: string,
): Promise<ApiResponse<GeneratedShareableLink>> => {
  const response = await axiosInstance.post(`/api/shares/pets/${petId}`);
  return response.data;
};
