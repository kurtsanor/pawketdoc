import { useQuery } from "@tanstack/react-query";
import { getSharedPet } from "../api/get-shared-pet";

/**
 * Hook to fetch shared pet information using a sharing token.
 * @param token the sharing token used to access the pet's records
 * @returns the pet's information and sharing expiration date, along with query status
 */
export const useSharedPet = (token: string) => {
  return useQuery({
    queryKey: ["sharedPet", token],
    queryFn: () => getSharedPet(token),
    enabled: !!token, // Only run the query if a token is provided
  });
};
