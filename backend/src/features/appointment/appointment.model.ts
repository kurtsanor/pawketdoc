import mongoose, { Schema } from "mongoose";
import { Appointment } from "./appointment.types.js";

/**
 * Defines the structure of the appointment documents in the database.
 * Each appointment document represents a scheduled appointment for a pet,
 * including details such as the title, date and time, notes, and clinic information.
 */
const appointmentSchema = new Schema<Appointment>(
  {
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true },
    title: { type: String, required: true },
    dateTime: { type: Date, required: true },
    notes: { type: String, required: false },
    clinic: { type: String, required: true },
  },
  { timestamps: true },
);

export const AppointmentModel = mongoose.model(
  "Appointment",
  appointmentSchema,
);
