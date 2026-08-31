import z from "zod";

const commonFields = {
  title: z.string(),
  recordDate: z.coerce.date(),
  notes: z.string(),
};

export const addRecordSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("Vaccination"),
    ...commonFields,
    vaccineName: z.string(),
    manufacturer: z.string(),
    batchNumber: z.string(),
    nextDueDate: z.coerce.date().optional(),
  }),
  z.object({
    type: z.literal("Medical Examination"),
    ...commonFields,
    findings: z.string(),
    diagnosis: z.string(),
  }),
  z.object({
    type: z.literal("Treatment"),
    ...commonFields,
    treatmentName: z.string(),
    description: z.string(),
  }),
  z.object({
    type: z.literal("Medication"),
    ...commonFields,
    medicationName: z.string(),
    dosage: z.string(),
    frequency: z.string(),
    duration: z.string(),
  }),
  z.object({
    type: z.literal("Laboratory Test"),
    ...commonFields,
    testName: z.string(),
    results: z.string(),
  }),
  z.object({
    type: z.literal("Procedure"),
    ...commonFields,
    procedureName: z.string(),
    procedureType: z.enum(["Surgical", "Dental", "Diagnostic", "Therapeutic", "Other"]),
    description: z.string(),
  }),
  z.object({
    type: z.literal("Observation"),
    ...commonFields,
    symptoms: z.string(),
    category: z.enum(["Behavior", "Appetite", "Activity", "Appearance", "Symptom", "Other"]),
  }),
]);