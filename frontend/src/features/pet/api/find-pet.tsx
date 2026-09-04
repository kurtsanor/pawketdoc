import axiosInstance from "@/lib/axios";

/**
 * Retrieves a pet by its ID.
 * @param petId the ID of the pet to retrieve
 * @returns the pet data if found, or an error if not found
 */
export const findPetById = async (petId: string) => {
  const response = await axiosInstance.get(`/api/pets/view/${petId}`);
  return response.data;
};
