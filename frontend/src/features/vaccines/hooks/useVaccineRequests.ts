import { useQuery } from "@tanstack/react-query";
import { getVaccineRequests } from "../api/get-vaccine-requests";

/**
 * Fetches pending vaccine requests for admin review.
 * @returns the query state and pending requests
 */
export const useVaccineRequests = () => useQuery({
  queryKey: ["vaccines", "requests"],
  queryFn: getVaccineRequests,
});
