import { useQuery } from "@tanstack/react-query";
import { getOwnerAnalytics } from "../api/get-owner-analytics";

/**
 * Hook to fetch analytics data for the currently authenticated pet owner.
 * @returns the result of the query, including data, loading state, and error state
 */
export const useAnalytics = () => {
  return useQuery({
    queryKey: ["analytics"],
    queryFn: getOwnerAnalytics,
  });
};
