import { z } from "zod";

export const createAppointmentSchema = z.object({
  petId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid pet ID"),
  title: z.string().trim().min(1, "Title is required").max(100),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .refine((value) => {
      const date = new Date(`${value}T00:00:00Z`);
      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    }, "Invalid calendar date"),
  time: z
    .string()
    .regex(
      /^(?:[01]\d|2[0-3]):[0-5]\d$/,
      "Time must be a valid time in HH:mm format",
    ),
  clinic: z.string().trim().min(1, "Clinic is required").max(150),
  notes: z.string().trim().max(1000).optional(),
});

export type CreateAppointmentInput = z.infer<
  typeof createAppointmentSchema
>;
