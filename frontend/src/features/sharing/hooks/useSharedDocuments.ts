import { useQuery } from "@tanstack/react-query";
import { getSharedDocuments } from "../api/get-shared-documents";

/**
 * Hook to fetch shared documents associated with a specific token.
 * @param token the temporary token used to access shared documents
 * @returns the query result containing the shared documents if successful, otherwise throws an error
 */
export const useSharedDocuments = (token: string) => {
  return useQuery({
    queryKey: ["shared-documents", token],
    queryFn: () => getSharedDocuments(token),
    enabled: !!token, // Only run the query if the token is provided
  });
};
