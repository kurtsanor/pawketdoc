import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Pet } from "../types/pet.types";

/**
 * Creates a new pet by sending a POST request to the API with the provided form data.
 * @param data the form data containing the pet's information to be created.
 * @returns the response data from the API after creating the pet.
 */
export const createPet = async (data: FormData): Promise<ApiResponse<Pet>> => {
  const response = await axiosInstance.post("api/pets", data);
  return response.data;
};
