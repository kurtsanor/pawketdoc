import { useQuery } from "@tanstack/react-query";
import { getSharedRecord } from "../api/get-shared-record";

/**
 * Hook to retrieve a shared record using a sharing token and record ID.
 * @param token the sharing token used to access the shared record
 * @param recordId the ID of the record to retrieve
 * @returns the shared record data if successful, otherwise throws an error
 */
export const useSharedRecord = (token: string, recordId: string) => {
  return useQuery({
    queryKey: ["sharedRecord", token, recordId],
    queryFn: () => getSharedRecord(token, recordId),
    enabled: !!token && !!recordId,
  });
};
