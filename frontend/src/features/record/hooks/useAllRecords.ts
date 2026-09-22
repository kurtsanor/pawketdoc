import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllRecords } from "../api/get-all-records";
import type { GetAllRecordsParams } from "../types/record.types";

export const useAllRecords = (params: GetAllRecordsParams = {}) => {
  return useInfiniteQuery({
    queryKey: ["all-records", params],
    queryFn: ({ pageParam }) => getAllRecords({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const pagination = lastPage.data?.pagination;

      return pagination && pagination.page < pagination.pages
        ? pagination.page + 1
        : undefined;
    },
  });
};
