import type { ApiResponse } from "@/shared/types/api-response";
import type {
  PetDocument,
  UploadDocumentRequest,
} from "../types/document.types";
import axiosInstance from "@/lib/axios";

/**
 * Uploads a document for a specific pet.
 * @param data - The request data containing the pet ID and the form data for the document upload.
 * @returns A promise that resolves to the API response containing the uploaded PetDocument.
 */
export const uploadDocument = async (
  data: UploadDocumentRequest,
): Promise<ApiResponse<PetDocument>> => {
  const response = await axiosInstance.post(
    `api/documents/pet/${data.petId}`,
    data.formData,
  );
  return response.data;
};
