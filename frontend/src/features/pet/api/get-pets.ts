import axiosInstance from "@/lib/axios";
import type { PaginatedPets } from "../types/pet.types";
import type { ApiResponse } from "@/shared/types/api-response";

export type SearchParams = {
  userId?: string;
  name?: string;
  nameMatching?: boolean;
  gender?: "Male" | "Female";
  birthdate?: Date;
  species?: "Dog" | "Cat";
  breed?: string;
  isNeutered?: boolean;
};

export type GetPetsParams = SearchParams & {
  page: number;
};

/**
 * Retrieves a list of pets from the API.
 * @returns the list of pets as an array of objects.
 */
export const getPets = async (
  params: GetPetsParams,
): Promise<ApiResponse<PaginatedPets>> => {
  const response = await axiosInstance.get("api/pets/search", { params });
  return response.data;
};
