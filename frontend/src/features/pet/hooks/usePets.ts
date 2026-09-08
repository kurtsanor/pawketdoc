import { useInfiniteQuery } from "@tanstack/react-query";
import { getPets, type SearchParams } from "../api/get-pets";

/**
 * Hook to fetch pets with infinite scrolling support.
 * @param params the search parameters for fetching pets
 * @returns the result of the useInfiniteQuery hook, including data, loading state, and pagination functions
 */
export const usePets = (params: SearchParams) => {
  return useInfiniteQuery({
    queryKey: ["pets", params],

    queryFn: ({ pageParam }) =>
      getPets({
        ...params,
        page: pageParam,
      }),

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
