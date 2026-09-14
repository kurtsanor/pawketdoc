import { useQuery } from "@tanstack/react-query";
import { getAllUnverified } from "../api/get-unverified";

/**
 * A custom hook that fetches unverified users from the backend API using React Query.
 * It provides caching, background updates, and other features for managing server state.
 * @returns The result of the React Query hook.
 */
export const useUnverifiedUsers = () => {
  return useQuery({
    queryKey: ["users", "unverified"],
    queryFn: getAllUnverified,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
