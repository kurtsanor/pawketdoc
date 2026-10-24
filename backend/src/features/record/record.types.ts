import { Document, Types } from "mongoose";

export const RECORD_TYPES = [
  "Vaccination",
  "Medical Examination",
  "Treatment",
  "Medication",
  "Laboratory Test",
  "Procedure",
  "Observation",
] as const;

export type RecordType = (typeof RECORD_TYPES)[number];

export type RecordAttachment = {
  publicId: string;
  fileName: string;
  mimeType: string;
  resourceType: string;
  format: string;
  _id?: Types.ObjectId;
};

/**
 * BaseRecord represents the common structure for all types of records in the system.
 * It includes fields for the pet ID, user ID, title, record date, notes, and attachments.
 * This type serves as a foundation for more specific record types, such as VaccinationRecord, MedicalExaminationRecord, TreatmentRecord, MedicationRecord, LaboratoryTestRecord, ProcedureRecord, and ObservationRecord.
 */
export type BaseRecord = Document & {
  petId: Types.ObjectId;
  userId: Types.ObjectId;
  type: RecordType;
  title: string;
  recordDate: Date;
  weight: number;
  notes: string;
  attachments: RecordAttachment[];
};

export type CreateRecordDto = {
  petId: string;
  type: RecordType;
  title: string;
  recordDate: Date;
  notes: string;
} & Record<string, unknown>;

export type UpdateRecordDto = Record<string, unknown>;

export type RecordFilters = {
  type?: RecordType;
  createdBy?: string;
  fromDate?: Date;
  toDate?: Date;
  search?: string;
  page: number;
  limit: number;
  sortOrder: "asc" | "desc";
};

/**
 * VaccinationRecord extends the BaseRecord type to include additional fields specific to vaccination records.
 * It includes the vaccine name, manufacturer, batch number, and an optional next due date for the vaccination. This type is used to represent vaccination records for pets in the system.
 */
export type VaccinationRecord = BaseRecord & {
  vaccineName: string;
  manufacturer: string;
  batchNumber: string;
  nextDueDate?: Date; // Optional field for the next due date of the vaccination
};

/**
 * MedicalExaminationRecord extends the BaseRecord type to include fields specific to medical examinations.
 * It includes findings and diagnosis fields, which are used to document the results of a medical examination for a pet.
 */
export type MedicalExaminationRecord = BaseRecord & {
  findings: string;
  diagnosis: string;
};

/**
 * TreatmentRecord extends the BaseRecord type to include fields specific to treatments.
 * It includes the treatment name and a description of the treatment, which are used to document treatments administered to a pet.
 */
export type TreatmentRecord = BaseRecord & {
  treatmentName: string;
  description: string;
};

/**
 * MedicationRecord extends the BaseRecord type to include fields specific to medications.
 * It includes the medication name, dosage, frequency, and duration, which are used to document medications prescribed to a pet.
 */
export type MedicationRecord = BaseRecord & {
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
};

/**
 * LaboratoryTestRecord extends the BaseRecord type to include fields specific to laboratory tests.
 * It includes the test name and results, which are used to document laboratory tests conducted for a pet.
 */
export type LaboratoryTestRecord = BaseRecord & {
  testName: string;
  results: string;
};

/**
 * ProcedureRecord extends the BaseRecord type to include fields specific to procedures.
 * It includes the procedure name, procedure type, and a description, which are used to document procedures performed on a pet.
 */
export type ProcedureRecord = BaseRecord & {
  procedureName: string;
  procedureType: string;
  description: string;
};

/**
 * ObservationRecord extends the BaseRecord type to include fields specific to observations.
 * It includes symptoms and category fields, which are used to document observations made about a pet's health or behavior.
 */
export type ObservationRecord = BaseRecord & {
  symptoms: string;
  category: string;
};
