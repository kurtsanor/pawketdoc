import axiosInstance from "@/lib/axios";
import type { Pet } from "../types/pet.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves a list of pets from the API.
 * @returns the list of pets as an array of objects.
 */
export const getPets = async (): Promise<ApiResponse<Pet[]>> => {
  const response = await axiosInstance.get("api/pets");
  return response.data;
};
