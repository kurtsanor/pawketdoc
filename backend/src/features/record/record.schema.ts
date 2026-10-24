import { z } from "zod";
import { requestVaccineSchema } from "../vaccines/vaccine.schema.js";
import { RECORD_TYPES } from "./record.types.js";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId");
const nonEmptyString = z.string().trim().min(1);

const baseRecordSchema = z.object({
  petId: objectId,
  title: nonEmptyString,
  recordDate: z.coerce.date(),
  weight: z.coerce
    .number()
    .positive("Weight must be greater than zero."),
  notes: nonEmptyString,
});

export const createRecordSchema = z.discriminatedUnion("type", [
  baseRecordSchema.extend({
    type: z.literal("Vaccination"),
    newVaccine: requestVaccineSchema.optional(),
    vaccineName: nonEmptyString,
    manufacturer: nonEmptyString,
    batchNumber: nonEmptyString,
    nextDueDate: z.coerce.date().optional(),
  }),
  baseRecordSchema.extend({
    type: z.literal("Medical Examination"),
    findings: nonEmptyString,
    diagnosis: nonEmptyString,
  }),
  baseRecordSchema.extend({
    type: z.literal("Treatment"),
    treatmentName: nonEmptyString,
    description: nonEmptyString,
  }),
  baseRecordSchema.extend({
    type: z.literal("Medication"),
    medicationName: nonEmptyString,
    dosage: nonEmptyString,
    frequency: nonEmptyString,
    duration: nonEmptyString,
  }),
  baseRecordSchema.extend({
    type: z.literal("Laboratory Test"),
    testName: nonEmptyString,
    results: nonEmptyString,
  }),
  baseRecordSchema.extend({
    type: z.literal("Procedure"),
    procedureName: nonEmptyString,
    procedureType: z.enum([
      "Surgical",
      "Dental",
      "Diagnostic",
      "Therapeutic",
      "Other",
    ]),
    description: nonEmptyString,
  }),
  baseRecordSchema.extend({
    type: z.literal("Observation"),
    symptoms: nonEmptyString,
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

export const updateRecordSchema = z
  .object({
    title: nonEmptyString.optional(),
    recordDate: z.coerce.date().optional(),
    weight: z.coerce
    .number()
    .positive("Weight must be greater than zero.")
    .optional(),
    notes: nonEmptyString.optional(),
    vaccineName: nonEmptyString.optional(),
    manufacturer: nonEmptyString.optional(),
    batchNumber: nonEmptyString.optional(),
    nextDueDate: z.coerce.date().optional(),
    findings: nonEmptyString.optional(),
    diagnosis: nonEmptyString.optional(),
    treatmentName: nonEmptyString.optional(),
    description: nonEmptyString.optional(),
    medicationName: nonEmptyString.optional(),
    dosage: nonEmptyString.optional(),
    frequency: nonEmptyString.optional(),
    duration: nonEmptyString.optional(),
    testName: nonEmptyString.optional(),
    results: nonEmptyString.optional(),
    procedureName: nonEmptyString.optional(),
    procedureType: z
      .enum(["Surgical", "Dental", "Diagnostic", "Therapeutic", "Other"])
      .optional(),
    symptoms: nonEmptyString.optional(),
    category: z
      .enum([
        "Behavior",
        "Appetite",
        "Activity",
        "Appearance",
        "Symptom",
        "Other",
      ])
      .optional(),
  })
  .strict()
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "At least one field must be provided",
  });

export const recordQuerySchema = z
  .object({
    type: z.enum(RECORD_TYPES).optional(),
    createdBy: objectId.optional(),
    fromDate: z.coerce.date().optional(),
    toDate: z.coerce.date().optional(),
    search: z.string().trim().min(1).optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(20),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  })
  .refine(
    ({ fromDate, toDate }) => !fromDate || !toDate || fromDate <= toDate,
    { message: "fromDate must be before or equal to toDate", path: ["toDate"] },
  );

export type RecordQuery = z.infer<typeof recordQuerySchema>;
