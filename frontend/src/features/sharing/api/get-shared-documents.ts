import type { PetDocument } from "@/features/document/types/document.types";
import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves shared documents associated with a specific token.
 * @param token the temporary token used to access shared documents
 * @returns the data containing the shared documents if successful, otherwise throws an error
 */
export const getSharedDocuments = async (
  token: string,
): Promise<ApiResponse<PetDocument[]>> => {
  const response = await axiosInstance.get(`/api/shares/${token}/documents`);
  return response.data;
};
