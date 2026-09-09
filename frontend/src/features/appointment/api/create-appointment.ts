import axiosInstance from "@/lib/axios";
import type {
  Appointment,
  AppointmentRequest,
} from "../types/appointment.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Creates a new appointment by sending a POST request to the backend API with the provided payload.
 * @param payload the data transfer object containing the details of the appointment to be created.
 * @returns the response data from the backend API, which includes the created appointment information and a success message.
 */
export const createAppointment = async (
  payload: AppointmentRequest,
): Promise<ApiResponse<Appointment>> => {
  const response = await axiosInstance.post("/api/appointments", payload);
  return response.data;
};
