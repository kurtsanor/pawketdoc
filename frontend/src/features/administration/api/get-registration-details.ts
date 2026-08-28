import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { RegistrationDetails } from "../types/administration.types";

/**
 * Fetches the registration details for a specific user by their ID.
 * @param userId the ID of the user whose registration details are to be fetched
 * @returns the registration details for the specified user
 */
export const getRegistrationDetails = async (
  userId: string,
): Promise<ApiResponse<RegistrationDetails>> => {
  const response = await axiosInstance.get(`/api/users/${userId}/attachments`);
  return response.data;
};
