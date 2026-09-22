import { useQuery } from "@tanstack/react-query";
import { getLguAnalytics } from "../api/get-lgu-analytics";

/**
 * Fetches analytics data for the LGU dashboard using React Query.
 * @returns the query result, including data, loading state, and error state
 */
export const useLguAnalytics = () => {
  return useQuery({
    queryKey: ["lgu-analytics"],
    queryFn: getLguAnalytics,
  });
};
