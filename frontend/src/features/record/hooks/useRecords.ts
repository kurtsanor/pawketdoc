import { useQuery } from "@tanstack/react-query";
import { getRecordsByPetId } from "../api/get-records";

/**
 * Hook to fetch records associated with a specific pet by its ID.
 * @param petId the ID of the pet for which to retrieve records.
 * @returns the result of the query, including data, error, and status.
 */
export const useRecords = (petId: string) => {
  return useQuery({
    queryKey: ["records", petId],
    queryFn: () => getRecordsByPetId(petId),
  });
};
