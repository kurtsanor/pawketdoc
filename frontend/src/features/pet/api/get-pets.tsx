import axiosInstance from "@/lib/axios";
import type { Pet } from "../types/pet.types";
import type { ApiResponse } from "@/shared/types/api-response";

export type SearchParams = {
  userId? : string
  name?: string;
  nameMatching?: boolean;
  gender?: "Male" | "Female";
  birthdate?: Date;
  species?: "Dog" | "Cat";
  breed?: string;
  isNeutered?: boolean;
}

/**
 * Retrieves a list of pets from the API.
 * @returns the list of pets as an array of objects.
 */
export const getPets = async (params: SearchParams): Promise<ApiResponse<Pet[]>> => {
  const response = await axiosInstance.get("api/pets/search", { params });
  return response.data;
};
