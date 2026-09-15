import axiosInstance from "@/lib/axios";
import type { PaginatedSharedPets } from "../types/sharing.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves all pets that have been shared with the authenticated user.
 * @param page - The page number to retrieve.
 * @returns the list of shared pets.
 */
export const findSharedPets = async ({
  page,
}: {
  page: number;
}): Promise<ApiResponse<PaginatedSharedPets>> => {
  const response = await axiosInstance.get("/api/pets/shared", {
    params: { page },
  });
  return response.data;
};
