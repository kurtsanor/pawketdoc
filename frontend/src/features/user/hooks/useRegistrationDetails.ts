import { useQuery } from "@tanstack/react-query";
import { getRegistrationDetails } from "../api/get-registration-details";

/**
 * Fetches the registration details for a specific user by their ID using React Query.
 * @param userId The ID of the user for whom to fetch registration details.
 * @returns the query result containing the registration details for the specified user.
 */
export const useRegistrationDetails = (userId: string) => {
  return useQuery({
    queryKey: ["registration", userId],
    queryFn: () => getRegistrationDetails(userId),
    enabled: !!userId, // Only run the query if userId is truthy
  });
};
