import axiosInstance from "@/lib/axios";

/**
 * Retrieves the download URL for a shared document using a temporary token and document ID.
 * @param token the temporary token used to access the shared document
 * @param documentId the ID of the document for which to retrieve the download URL
 * @returns the data containing the download URL and related metadata if successful, otherwise throws an error
 */
export const getSharedDocument = async (token: string, documentId: string) => {
  const response = await axiosInstance.get(
    `/api/shares/${token}/documents/${documentId}`,
  );
  return response.data;
};
