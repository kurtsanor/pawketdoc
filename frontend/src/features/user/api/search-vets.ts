import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { User } from "../types/user.types";

/**
 * Searches for verified veterinarians based on the provided search query.
 * @param searchQuery the search criteria, including the search text q
 * @returns the matching veterinarians with their public directory details
 */
export const searchVets = async (
  searchQuery: string,
): Promise<ApiResponse<User[]>> => {
  const response = await axiosInstance.get("/api/users/vets", {
    params: { q: searchQuery },
  });
  return response.data;
};
