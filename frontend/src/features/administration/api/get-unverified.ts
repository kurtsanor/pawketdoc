import axiosInstance from "@/lib/axios";
import type { UnverifiedUser } from "../types/administration.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves a list of unverified users from the backend API.
 * @returns A promise resolving to the list of unverified users.
 */
export const getAllUnverified = async (): Promise<
  ApiResponse<UnverifiedUser[]>
> => {
  const response = await axiosInstance.get("/api/users/unverified");
  return response.data;
};
