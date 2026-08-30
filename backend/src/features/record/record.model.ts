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
 * It includes common fields that are shared across different types of records, such as petId, userId, title, recordDate, and notes.
 * This schema is intended to be extended by more specific record schemas if needed.
 */
const baseRecordSchema = new Schema<BaseRecord>(
  {
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    recordDate: { type: Date, required: true },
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
    timestamps: true, // Automatically adds createdAt and updatedAt fields
    discriminatorKey: "type", // Allows for different types of records to be stored in the same collection
  },
);

baseRecordSchema.index({ petId: 1, recordDate: -1 });
baseRecordSchema.index({ petId: 1, type: 1, recordDate: -1 });
baseRecordSchema.index({ userId: 1 });

export const RecordModel = mongoose.model("Record", baseRecordSchema);

/**
 * A schema for the VaccinationRecord model, which extends the base Record model.
 * It includes additional fields specific to vaccination records, such as vaccineName, vaccineType, manufacturer, batchNumber, and nextDueDate.
 * This schema is used to store vaccination records for pets in the database.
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
 * A schema for the MedicalExaminationRecord model, which extends the base Record model.
 * It includes additional fields specific to medical examination records, such as findings and diagnosis.
 * This schema is used to store medical examination records for pets in the database.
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
 * A schema for the TreatmentRecord model, which extends the base Record model.
 * It includes additional fields specific to treatment records, such as treatmentName, and description.
 * This schema is used to store treatment records for pets in the database.
 */
export const TreatmentRecordModel = RecordModel.discriminator<TreatmentRecord>(
  "Treatment",
  new Schema({
    treatmentName: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  }),
);

/**
 * A schema for the MedicationRecord model, which extends the base Record model.
 * It includes additional fields specific to medication records, such as medicationName, dosage, frequency, and duration.
 * This schema is used to store medication records for pets in the database.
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
 * A schema for the LaboratoryTestRecord model, which extends the base Record model.
 * It includes additional fields specific to laboratory test records, such as testName and results.
 * This schema is used to store laboratory test records for pets in the database.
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
 * A schema for the ProcedureRecord model, which extends the base Record model.
 * It includes additional fields specific to procedure records, such as procedureName and description.
 * This schema is used to store procedure records for pets in the database.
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
 * A schema for the ObservationRecord model, which extends the base Record model.
 * It includes additional fields specific to observation records, such as symptoms and category.
 * This schema is used to store observation records for pets in the database.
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
