import { useInfiniteQuery } from "@tanstack/react-query";
import { findSharedPets } from "../api/find-shared-pets";

/**
 * Hook to fetch pets that have been shared with the authenticated user, with infinite scrolling support.
 * @returns the result of the useInfiniteQuery hook, including data, loading state, and pagination functions
 */
export const useSharedPets = () => {
  return useInfiniteQuery({
    queryKey: ["sharedPets"],
    queryFn: ({ pageParam }) =>
      findSharedPets({
        page: pageParam,
      }),
    initialPageParam: 1,

    // Calculate the next page value based on the current page and total pages from the last fetched data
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
