import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { PaginatedUsersResponse } from "../types/administration.types";

/**
 * Retrieves a paginated list of users from the backend API.
 * @param page the page number to retrieve (default is 1)
 * @param limit the number of users to retrieve per page (default is 10)
 * @returns the paginated list of users along with pagination information
 */
export const getUsers = async (
  page: number = 1,
  limit: number = 10,
): Promise<ApiResponse<PaginatedUsersResponse>> => {
  const response = await axiosInstance.get(
    `/api/users?page=${page}&limit=${limit}`,
  );
  return response.data;
};
