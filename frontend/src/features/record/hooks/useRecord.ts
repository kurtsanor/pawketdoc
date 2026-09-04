import { useQuery } from "@tanstack/react-query";
import { getRecordById } from "../api/get-record";

/**
 * Hook to fetch a record by its ID using React Query.
 * @param recordId the ID of the record to fetch
 * @returns the query result containing the record data, loading state, and error state
 */
export const useRecord = (recordId: string) => {
  return useQuery({
    queryKey: ["record", recordId],
    queryFn: () => getRecordById(recordId),
    enabled: !!recordId, // Only run the query if recordId is truthy
  });
};
