import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { SharedPet } from "../types/sharing.types";

/**
 * Retrieves a pet's information using a sharing token.
 * @param token the sharing token used to access the pet's records
 * @returnsthe pet's information and sharing expiration date
 */
export const getSharedPet = async (
  token: string,
): Promise<ApiResponse<SharedPet>> => {
  const response = await axiosInstance.get(`/api/shares/${token}`);
  return response.data;
};
