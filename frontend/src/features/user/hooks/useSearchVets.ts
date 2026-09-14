import { useQuery } from "@tanstack/react-query";
import { searchVets } from "../api/search-vets";

/**
 * A custom hook for searching verified veterinarians.
 * @param searchQuery the search criteria, including the search text q
 * @returns the matching veterinarians with their public directory details
 */
export const useSearchVets = (searchQuery: string) => {
  return useQuery({
    queryKey: ["vets", searchQuery],
    queryFn: () => searchVets(searchQuery),
    enabled: !!searchQuery, // Only run the query if searchQuery is not empty
  });
};
