import { useQuery } from "@tanstack/react-query";
import { findPetById } from "../api/find-pet";

/**
 * Hook to fetch pet data by its ID using React Query.
 * @param param0 the pet ID to fetch data for
 * @returns the query result containing the pet data or an error if not found
 */
export const usePet = ({ petId }: { petId: string }) => {
  return useQuery({
    queryKey: ["pet", petId],
    queryFn: () => findPetById(petId),
    enabled: !!petId, // Only run the query if petId is truthy
  });
};
