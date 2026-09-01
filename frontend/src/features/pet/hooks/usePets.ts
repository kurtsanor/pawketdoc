import { useQuery } from "@tanstack/react-query";
import { getPets } from "../api/get-pets";

/**
 * Hook to fetch the list of pets using React Query.
 * @returns the query result containing the list of pets and the query status.
 */
export const usePets = () => {
  return useQuery({
    queryKey: ["pets"],
    queryFn: getPets,
  });
};
