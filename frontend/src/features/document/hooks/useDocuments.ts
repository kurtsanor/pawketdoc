import { useQuery } from "@tanstack/react-query";
import { getDocumentsByPetId } from "../api/get-documents";

/**
 * Hook to fetch documents associated with a specific pet by its ID.
 * @param petId the ID of the pet for which to retrieve documents.
 * @returns the query object from React Query, which includes methods and state for the fetch operation.
 */
export const useDocuments = (petId: string) => {
  return useQuery({
    queryKey: ["documents", petId],
    queryFn: () => getDocumentsByPetId(petId),
    enabled: !!petId, // Only run the query if petId is provided
  });
};
