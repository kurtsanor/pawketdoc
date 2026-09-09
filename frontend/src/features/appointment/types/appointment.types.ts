import type z from "zod";
import type { appointmentSchema } from "../schemas/appointment.schema";

export type Appointment = {
  _id: string;
  petId: string;
  title: string;
  dateTime: string; // ISO 8601 format
  notes?: string;
  clinic: string;
};

export type CreateAppointmentDto = Omit<Appointment, "dateTime"> & {
  date: string; // Format: YYYY-MM-DD
  time: string; // Format: HH:mm
};

export type AppointmentRequest = z.infer<typeof appointmentSchema>;
