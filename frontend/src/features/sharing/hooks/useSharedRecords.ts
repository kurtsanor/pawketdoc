import type { GetRecordsParams } from "@/features/record/types/record.types";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getSharedRecords } from "../api/get-shared-records";

/**
 * Hook to fetch shared records associated with a specific sharing token and optional filters.
 * @param token the sharing token used to access the pet's records
 * @param params the optional filters for record type and date range
 * @returns the result of the query, including data, error, and status.
 */
export const useSharedRecords = (
  token: string,
  params: Omit<GetRecordsParams, "petId">,
) => {
  return useInfiniteQuery({
    queryKey: ["sharedRecords", token, params],
    queryFn: ({ pageParam }) => {
      return getSharedRecords(token, { ...params, page: pageParam });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const pagination = lastPage.data?.paginatedRecords.pagination;

      if (!pagination) {
        return undefined;
      }

      return pagination.page < pagination.pages
        ? pagination.page + 1
        : undefined;
    },
  });
};
