import type { Document, Types } from "mongoose";
import type { z } from "zod";
import type { createVaccineSchema, updateVaccineSchema } from "./vaccine.schema.js";

export const VACCINE_SPECIES = ["Dog", "Cat"] as const;
export type VaccineSpecies = (typeof VACCINE_SPECIES)[number];

export type Vaccine = Document<Types.ObjectId> & {
  vaccineName: string;
  manufacturerIds: Types.ObjectId[];
  species: VaccineSpecies;
  isActive: boolean;
  isVerified: boolean;
  approvalStatus: "APPROVED" | "PENDING";
  requestedAt?: Date;
  requestedBy?: Types.ObjectId;
  requestRecordId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateVaccineDto = z.infer<typeof createVaccineSchema>;
export type UpdateVaccineDto = z.infer<typeof updateVaccineSchema>;
