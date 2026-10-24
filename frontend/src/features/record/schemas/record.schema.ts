import { z } from "zod";
import { requestVaccineSchema } from "@/features/vaccines/schemas/vaccine.schema";

const baseRecordSchema = z.object({
  title: z.string().trim().min(1),
  recordDate: z.date(),
  weight: z
    .number({
      error: "Weight is required.",
    })
    .positive("Weight must be greater than zero."),
  notes: z.string().trim().min(1),
});

export const recordSchema = z.discriminatedUnion("type", [
  baseRecordSchema.extend({
    type: z.literal("Vaccination"),
    newVaccine: requestVaccineSchema.optional(),
    vaccineName: z.string().trim().min(1, "Please select a vaccine"),
    manufacturer: z.string().trim().min(1, "Please select a manufacturer"),
    batchNumber: z.string().trim().min(1),
    nextDueDate: z.date().optional(),
  }),
  baseRecordSchema.extend({
    type: z.literal("Medical Examination"),
    findings: z.string().trim().min(1),
    diagnosis: z.string().trim().min(1),
  }),
  baseRecordSchema.extend({
    type: z.literal("Treatment"),
    treatmentName: z.string().trim().min(1),
    description: z.string().trim().min(1),
  }),
  baseRecordSchema.extend({
    type: z.literal("Medication"),
    medicationName: z.string().trim().min(1),
    dosage: z.string().trim().min(1),
    frequency: z.string().trim().min(1),
    duration: z.string().trim().min(1),
  }),
  baseRecordSchema.extend({
    type: z.literal("Laboratory Test"),
    testName: z.string().trim().min(1),
    results: z.string().trim().min(1),
  }),
  baseRecordSchema.extend({
    type: z.literal("Procedure"),
    procedureName: z.string().trim().min(1),
    procedureType: z.enum([
      "Surgical",
      "Dental",
      "Diagnostic",
      "Therapeutic",
      "Other",
    ]),
    description: z.string().trim().min(1),
  }),
  baseRecordSchema.extend({
    type: z.literal("Observation"),
    symptoms: z.string().trim().min(1),
    category: z.enum([
      "Behavior",
      "Appetite",
      "Activity",
      "Appearance",
      "Symptom",
      "Other",
    ]),
  }),
]);

export type RecordSchema = z.infer<typeof recordSchema>;
