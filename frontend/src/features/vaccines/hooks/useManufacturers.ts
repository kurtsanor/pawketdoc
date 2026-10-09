import { useQuery } from "@tanstack/react-query";
import { getManufacturers } from "../api/get-manufacturers";

/**
 * Hook to fetch the active manufacturers that can be assigned to a vaccine.
 * @returns the query object containing the manufacturers and the request state.
 */
export const useManufacturers = () =>
  useQuery({
    queryKey: ["vaccines", "manufacturers"],
    queryFn: getManufacturers,
  });
