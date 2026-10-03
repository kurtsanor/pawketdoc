import { injectable } from "tsyringe";
import { PetModel } from "../pet/pet.model.js";
import { RecordModel } from "../record/record.model.js";
import { createZip } from "../../lib/zip.js";
import type { RecordType } from "../record/record.types.js";

const csvValue = (value: unknown): string => {
  if (value === null || value === undefined) return "";
  const text = value instanceof Date ? value.toISOString() : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

const csv = (headers: string[], rows: Record<string, unknown>[]) =>
  Buffer.from(
    `\ufeff${headers.join(",")}\r\n${rows
      .map((row) => headers.map((header) => csvValue(row[header])).join(","))
      .join("\r\n")}\r\n`,
    "utf8",
  );

const commonRecordHeaders = [
  "record_id",
  "pet_id",
  "created_by_user_id",
  "title",
  "record_date",
  "notes",
  "created_at",
  "updated_at",
];

type RecordField = {
  header: string;
  property: string;
};

type RecordExportDefinition = {
  type: RecordType;
  fileName: string;
  fields: RecordField[];
};

const recordExports: RecordExportDefinition[] = [
  {
    type: "Vaccination",
    fileName: "Vaccination.csv",
    fields: [
      { header: "vaccine_name", property: "vaccineName" },
      { header: "manufacturer", property: "manufacturer" },
      { header: "batch_number", property: "batchNumber" },
      { header: "next_due_date", property: "nextDueDate" },
    ],
  },
  {
    type: "Medical Examination",
    fileName: "Medical Examination.csv",
    fields: [
      { header: "findings", property: "findings" },
      { header: "diagnosis", property: "diagnosis" },
    ],
  },
  {
    type: "Treatment",
    fileName: "Treatment.csv",
    fields: [
      { header: "treatment_name", property: "treatmentName" },
      { header: "description", property: "description" },
    ],
  },
  {
    type: "Medication",
    fileName: "Medication.csv",
    fields: [
      { header: "medication_name", property: "medicationName" },
      { header: "dosage", property: "dosage" },
      { header: "frequency", property: "frequency" },
      { header: "duration", property: "duration" },
    ],
  },
  {
    type: "Laboratory Test",
    fileName: "Laboratory Test.csv",
    fields: [
      { header: "test_name", property: "testName" },
      { header: "results", property: "results" },
    ],
  },
  {
    type: "Procedure",
    fileName: "Procedure.csv",
    fields: [
      { header: "procedure_name", property: "procedureName" },
      { header: "procedure_type", property: "procedureType" },
      { header: "description", property: "description" },
    ],
  },
  {
    type: "Observation",
    fileName: "Observation.csv",
    fields: [
      { header: "symptoms", property: "symptoms" },
      { header: "category", property: "category" },
    ],
  },
];

const createRecordRow = (
  record: Record<string, unknown>,
  fields: RecordField[],
) => {
  const row: Record<string, unknown> = {
    record_id: record._id,
    pet_id: record.petId,
    created_by_user_id: record.userId,
    title: record.title,
    record_date: record.recordDate,
    notes: record.notes,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };

  for (const field of fields) {
    row[field.header] = record[field.property];
  }

  return row;
};

@injectable()
export class ExportService {
  async exportPetData(userId: string): Promise<Buffer> {
    const petDocuments = await PetModel.find({ userId })
      .sort({ createdAt: 1 })
      .lean();
    const petIds = petDocuments.map((pet) => pet._id);
    const recordDocuments = await RecordModel.find({ petId: { $in: petIds } })
      .sort({ recordDate: 1 })
      .lean();
    const pets = petDocuments as unknown as Record<string, unknown>[];
    const records = recordDocuments as unknown as Record<string, unknown>[];

    const petRows = pets.map((pet) => ({
      pet_id: pet._id,
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      birthdate: pet.birthdate,
      gender: pet.gender,
      is_neutered: pet.isNeutered,
      biography: pet.biography,
      created_at: pet.createdAt,
      updated_at: pet.updatedAt,
    }));

    const entries = [
      {
        name: "pets.csv",
        data: csv(
          [
            "pet_id",
            "name",
            "species",
            "breed",
            "birthdate",
            "gender",
            "is_neutered",
            "biography",
            "created_at",
            "updated_at",
          ],
          petRows,
        ),
      },
      ...recordExports.flatMap((definition) => {
        const rows = records
          .filter((record) => record.type === definition.type)
          .map((record) => createRecordRow(record, definition.fields));

        if (rows.length === 0) return [];

        return [
          {
            name: `Record/${definition.fileName}`,
            data: csv(
              [
                ...commonRecordHeaders,
                ...definition.fields.map((field) => field.header),
              ],
              rows,
            ),
          },
        ];
      }),
    ];

    return createZip(entries);
  }
}
