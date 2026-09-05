import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Pet, UpdatePetDto } from "../types/pet.types";

/**
 * Updates a pet's information by its ID.
 * @param petId The ID of the pet to be updated.
 * @param data The data to update the pet with, in FormData format.
 * @returns A promise resolving to the response data from the API.
 */
export const updatePetById = async (
  payload: UpdatePetDto,
): Promise<ApiResponse<Pet>> => {
  const response = await axiosInstance.patch(
    `api/pets/${payload.petId}`,
    payload.data,
  );
  return response.data;
};
