import axiosInstance from "@/lib/axios";
import type { Appointment } from "../types/appointment.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Retrieves all appointments of a specific pet by sending a GET request to the backend API.
 * @param petId the ID of the pet for which to fetch appointments.
 * @returns the response data from the backend API, which includes the list of appointments associated with the specified pet ID.
 */
export const getAppointmentsByPetId = async (
  petId: string,
): Promise<ApiResponse<Appointment[]>> => {
  const response = await axiosInstance.get(`/api/appointments/pets/${petId}`);
  return response.data;
};
