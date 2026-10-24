import mongoose, { Schema } from "mongoose";
import {
  BaseRecord,
  LaboratoryTestRecord,
  MedicalExaminationRecord,
  MedicationRecord,
  ObservationRecord,
  ProcedureRecord,
  TreatmentRecord,
  VaccinationRecord,
} from "./record.types.js";

/**
 * The base schema for the Record model.
 * It includes common fields shared across different types of records,
 * such as petId, userId, title, recordDate, weight, and notes.
 */
const baseRecordSchema = new Schema<BaseRecord>(
  {
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    recordDate: { type: Date, required: true },
    weight: {
      type: Number,
      required: true,
      min: [0.01, "Weight must be greater than zero."],
    },
    notes: { type: String, required: true, trim: true },
    attachments: {
      type: [
        {
          publicId: { type: String, required: true },
          fileName: { type: String, required: true },
          mimeType: { type: String, required: true },
          resourceType: { type: String, required: true },
          format: { type: String, required: true },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
    discriminatorKey: "type",
  },
);

baseRecordSchema.index({ petId: 1, recordDate: -1 });
baseRecordSchema.index({ petId: 1, type: 1, recordDate: -1 });
baseRecordSchema.index({ userId: 1 });

export const RecordModel = mongoose.model("Record", baseRecordSchema);

/**
 * Vaccination records.
 */
export const VaccinationRecordModel =
  RecordModel.discriminator<VaccinationRecord>(
    "Vaccination",
    new Schema({
      vaccineName: { type: String, required: true, trim: true },
      manufacturer: { type: String, required: true, trim: true },
      batchNumber: { type: String, required: true, trim: true },
      nextDueDate: { type: Date, required: false },
    }),
  );

/**
 * Medical examination records.
 */
export const MedicalExaminationRecordModel =
  RecordModel.discriminator<MedicalExaminationRecord>(
    "Medical Examination",
    new Schema({
      findings: { type: String, required: true, trim: true },
      diagnosis: { type: String, required: true, trim: true },
    }),
  );

/**
 * Treatment records.
 */
export const TreatmentRecordModel = RecordModel.discriminator<TreatmentRecord>(
  "Treatment",
  new Schema({
    treatmentName: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  }),
);

/**
 * Medication records.
 */
export const MedicationRecordModel =
  RecordModel.discriminator<MedicationRecord>(
    "Medication",
    new Schema({
      medicationName: { type: String, required: true, trim: true },
      dosage: { type: String, required: true, trim: true },
      frequency: { type: String, required: true, trim: true },
      duration: { type: String, required: true, trim: true },
    }),
  );

/**
 * Laboratory test records.
 */
export const LaboratoryTestRecordModel =
  RecordModel.discriminator<LaboratoryTestRecord>(
    "Laboratory Test",
    new Schema({
      testName: { type: String, required: true, trim: true },
      results: { type: String, required: true, trim: true },
    }),
  );

/**
 * Procedure records.
 */
export const ProcedureRecordModel = RecordModel.discriminator<ProcedureRecord>(
  "Procedure",
  new Schema({
    procedureName: { type: String, required: true, trim: true },
    procedureType: {
      type: String,
      enum: ["Surgical", "Dental", "Diagnostic", "Therapeutic", "Other"],
      required: true,
      trim: true,
    },
    description: { type: String, required: true, trim: true },
  }),
);

/**
 * Observation records.
 */
export const ObservationRecordModel =
  RecordModel.discriminator<ObservationRecord>(
    "Observation",
    new Schema({
      symptoms: { type: String, required: true, trim: true },
      category: {
        type: String,
        enum: [
          "Behavior",
          "Appetite",
          "Activity",
          "Appearance",
          "Symptom",
          "Other",
        ],
        required: true,
      },
    }),
  );
