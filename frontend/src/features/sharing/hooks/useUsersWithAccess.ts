import { useQuery } from "@tanstack/react-query";
import { findUsersWithAccessByPetId } from "../api/find-has-access";

/**
 * Hook to fetch users with access to a specific pet.
 * @param petId the ID of the pet for which to fetch users with access
 * @returns the query result containing an array of users with access to the specified pet
 */
export const useUsersWithAccess = (petId: string) => {
  return useQuery({
    queryKey: ["access", petId],
    queryFn: () => findUsersWithAccessByPetId(petId),
    enabled: !!petId, // Only run the query if petId is truthy
  });
};
