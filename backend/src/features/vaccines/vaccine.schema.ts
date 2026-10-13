import { z } from "zod";
import { VACCINE_SPECIES } from "./vaccine.types.js";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId");

const vaccineFields = z.object({
  vaccineName: z
    .string()
    .trim()
    .min(1, "Vaccine name is required")
    .max(100, "Vaccine name must be 100 characters or fewer"),
  manufacturerIds: z
    .array(objectId)
    .min(1, "At least one manufacturer is required")
    .refine(
      (ids) => new Set(ids.map((id) => id.toLowerCase())).size === ids.length,
      "Manufacturer IDs must be unique",
    ),
  species: z.enum(VACCINE_SPECIES),
  isActive: z.boolean(),
  isVerified: z.boolean(),
});

export const requestVaccineSchema = vaccineFields.pick({ vaccineName: true, manufacturerIds: true, species: true }).strict();

export const processVaccineRequestSchema = requestVaccineSchema.extend({
  decision: z.enum(["APPROVE", "REJECT"]).default("APPROVE"),
});

export const createVaccineSchema = vaccineFields.extend({
  isActive: z.boolean().default(true),
  isVerified: z.boolean().default(false),
});

export const updateVaccineSchema = vaccineFields.partial().refine(
  (data) => Object.values(data).some((value) => value !== undefined),
  "At least one field must be provided",
);

export const vaccineParamsSchema = z.object({ vaccineId: objectId });

export const vaccineQuerySchema = z.object({ species: z.enum(VACCINE_SPECIES) });


