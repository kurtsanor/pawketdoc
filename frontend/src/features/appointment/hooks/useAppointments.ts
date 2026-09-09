import { useQuery } from "@tanstack/react-query";
import { getAppointmentsByPetId } from "../api/get-appointments";

/**
 * Hook to fetch appointments for a specific pet using React Query's useQuery.
 * @param petId the ID of the pet for which to fetch appointments.
 * @returns the query object that contains the fetched appointments data, loading state, and error state.
 */
export const useAppointments = (petId: string) => {
  return useQuery({
    queryKey: ["appointments"],
    queryFn: () => getAppointmentsByPetId(petId),
    enabled: !!petId, // Only run the query if petId is truthy
  });
};
