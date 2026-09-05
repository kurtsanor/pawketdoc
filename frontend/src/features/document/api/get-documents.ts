import type { ApiResponse } from "@/shared/types/api-response";
import type { PetDocument } from "../types/document.types";
import axiosInstance from "@/lib/axios";

/**
 * Retrieves all documents associated with a specific pet by its ID.
 * @param petId the ID of the pet for which to retrieve documents.
 * @returns the API response containing an array of PetDocument objects.
 */
export const getDocumentsByPetId = async (
  petId: string,
): Promise<ApiResponse<PetDocument[]>> => {
  const response = await axiosInstance.get(`/api/documents/pet/${petId}`);
  return response.data;
};
