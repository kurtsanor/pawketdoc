import { z } from "zod";

export const requestVaccineSchema = z.object({
  vaccineName: z.string().trim().min(1, "Vaccine name is required").max(100),
  species: z.enum(["Dog", "Cat"]),
  manufacturerIds: z.array(z.string()).min(1, "Select at least one manufacturer"),
});
