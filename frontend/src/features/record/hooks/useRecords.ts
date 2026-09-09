import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getRecordsByPetId } from "../api/get-records";
import type { GetRecordsParams } from "../types/record.types";

/**
 * Hook to fetch records associated with a specific pet by its ID.
 * @param petId the ID of the pet for which to retrieve records.
 * @returns the result of the query, including data, error, and status.
 */
export const useRecords = (params: GetRecordsParams) => {
  return useInfiniteQuery({
    queryKey: ["records", params],
    queryFn: ({ pageParam }) => {
      console.log(params);

      return getRecordsByPetId({ ...params, page: pageParam });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const pagination = lastPage.data?.pagination;

      if (!pagination) {
        return undefined;
      }

      return pagination.page < pagination.pages
        ? pagination.page + 1
        : undefined;
    },
  });
};
