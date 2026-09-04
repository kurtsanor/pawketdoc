import { useQuery } from "@tanstack/react-query";
import { getPets, type SearchParams } from "../api/get-pets";


/**
 * Hook to fetch the list of pets using React Query.
 * @returns the query result containing the list of pets and the query status.
 */
export const usePets = (params: SearchParams) => {
  return useQuery({
    queryKey: ["pets", params],
    queryFn: () => getPets(params),
  });
};
