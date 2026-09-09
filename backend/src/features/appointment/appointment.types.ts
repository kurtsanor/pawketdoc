import { Document, Types } from "mongoose";

export type Appointment = Document & {
  petId: Types.ObjectId;
  title: string;
  dateTime: Date;
  notes: string;
  clinic: string;
};

export type CreateAppointmentDto = Omit<Appointment, "petId" | "dateTime"> & {
  petId: string;
  date: string; // Format: YYYY-MM-DD
  time: string; // Format: HH:mm AM/PM
};
