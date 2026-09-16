import { useQuery } from "@tanstack/react-query";
import { me } from "../api/me";

/**
 * Hook to fetch the currently authenticated user's information.
 * It calls the `me` function from the API layer to retrieve user data.
 * @returns the query result containing user data and query state (loading, error, success).
 */
export const useAuth = () => {
  return useQuery({
    queryKey: ["me"],
    queryFn: me,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
