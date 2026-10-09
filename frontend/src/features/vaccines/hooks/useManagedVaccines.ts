import { useQuery } from "@tanstack/react-query";
import { getManagedVaccines } from "../api/get-managed-vaccines";

/**
 * Hook to fetch all vaccines, including inactive ones, for the admin vaccine catalog.
 * @returns the query object containing the vaccines and the request state.
 */
export const useManagedVaccines = () =>
  useQuery({
    queryKey: ["vaccines", "manage"],
    queryFn: getManagedVaccines,
  });
