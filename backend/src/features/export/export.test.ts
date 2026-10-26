import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockPetFind, mockRecordFind, mockCreateZip, mockUserFindById } =
  vi.hoisted(() => ({
    mockPetFind: vi.fn(),
    mockRecordFind: vi.fn(),
    mockCreateZip: vi.fn(),
    mockUserFindById: vi.fn(),
  }));

vi.mock("tsyringe", () => ({
  injectable: () => (target: unknown) => target,
}));

vi.mock("../pet/pet.model.js", () => ({
  PetModel: {
    find: mockPetFind,
  },
}));

vi.mock("../record/record.model.js", () => ({
  RecordModel: {
    find: mockRecordFind,
  },
}));

vi.mock("../user/user.model.js", () => ({
  UserModel: {
    findById: mockUserFindById,
  },
}));

vi.mock("../../lib/zip.js", () => ({
  createZip: mockCreateZip,
}));

import { ExportService } from "./export.service.js";

const userId = "user-123";

const createPet = (overrides: Record<string, unknown> = {}) => ({
  _id: "pet-1",
  name: "Mikado",
  species: "Cat",
  breed: "British Shorthair",
  birthdate: new Date("2026-08-12T00:00:00.000Z"),
  gender: "Male",
  isNeutered: true,
  biography: "Friendly cat",
  createdAt: new Date("2026-09-01T00:00:00.000Z"),
  updatedAt: new Date("2026-09-10T00:00:00.000Z"),
  ...overrides,
});

const createRecord = (
  type: string,
  overrides: Record<string, unknown> = {},
) => ({
  _id: `record-${type}`,
  type,
  petId: { name: "Mikado" },
  userId: { firstName: "Test", lastName: "User" },
  title: `${type} record`,
  recordDate: new Date("2026-09-15T00:00:00.000Z"),
  notes: "Sample notes",
  createdAt: new Date("2026-09-15T01:00:00.000Z"),
  updatedAt: new Date("2026-09-15T02:00:00.000Z"),
  ...overrides,
});

const setupQueries = (pets: unknown[] = [], records: unknown[] = []) => {
  const petLean = vi.fn().mockResolvedValue(pets);
  const petSort = vi.fn().mockReturnValue({ lean: petLean });
  mockPetFind.mockReturnValue({ sort: petSort });

  const recordLean = vi.fn().mockResolvedValue(records);
  const recordPopulateUser = vi.fn().mockReturnValue({ lean: recordLean });
  const recordPopulatePet = vi
    .fn()
    .mockReturnValue({ populate: recordPopulateUser });
  const recordSort = vi.fn().mockReturnValue({
    populate: recordPopulatePet,
  });
  mockRecordFind.mockReturnValue({ sort: recordSort });

  return {
    petSort,
    petLean,
    recordSort,
    recordPopulatePet,
    recordPopulateUser,
    recordLean,
  };
};

const getEntries = () => {
  const call = mockCreateZip.mock.calls[0];
  return call?.[0] as { name: string; data: Buffer }[];
};

const getCsvText = (
  entries: { name: string; data: Buffer }[],
  name: string,
) => {
  const entry = entries.find((item) => item.name === name);
  if (!entry) throw new Error(`Missing ZIP entry: ${name}`);

  return entry.data.toString("utf8");
};

describe("ExportService", () => {
  let service: ExportService;

  beforeEach(() => {
    vi.clearAllMocks();

    service = new ExportService();

    mockCreateZip.mockReturnValue(Buffer.from("mock zip"));

    mockUserFindById.mockReturnValue({
      lean: vi.fn().mockResolvedValue(null),
    });
  });

  describe("exportPetData", () => {
    it("should query the user's pets and their records in ascending order", async () => {
      const pet = createPet();
      const queries = setupQueries([pet], []);

      await service.exportPetData(userId);

      expect(mockPetFind).toHaveBeenCalledWith({ userId });
      expect(queries.petSort).toHaveBeenCalledWith({ createdAt: 1 });

      expect(mockRecordFind).toHaveBeenCalledWith({
        petId: { $in: [pet._id] },
      });
      expect(queries.recordSort).toHaveBeenCalledWith({ recordDate: 1 });
      expect(queries.recordPopulatePet).toHaveBeenCalledWith("petId", "name");
      expect(queries.recordPopulateUser).toHaveBeenCalledWith(
        "userId",
        "firstName lastName",
      );
    });

    it("should create a ZIP containing profile.csv and pets.csv even when the user has no pets", async () => {
      setupQueries([], []);

      const result = await service.exportPetData(userId);

      expect(mockRecordFind).toHaveBeenCalledWith({
        petId: { $in: [] },
      });
      expect(mockCreateZip).toHaveBeenCalledOnce();

      const names = getEntries().map((entry) => entry.name);

      expect(names).toContain("profile.csv");
      expect(names).toContain("pets.csv");
      expect(names).toHaveLength(2);

      expect(result).toEqual(Buffer.from("mock zip"));
    });

    it("should export pet fields with the expected headers and values", async () => {
      setupQueries([createPet()], []);

      await service.exportPetData(userId);

      const petsCsv = getCsvText(getEntries(), "pets.csv");

      expect(petsCsv.startsWith("\ufeff")).toBe(true);
      expect(petsCsv).toContain(
        "pet_number,name,species,breed,birthdate,gender,is_neutered,biography,created_at,updated_at",
      );
      expect(petsCsv).toContain(
        "1,Mikado,Cat,British Shorthair,2026-08-12T00:00:00.000Z,Male,true,Friendly cat,2026-09-01T00:00:00.000Z,2026-09-10T00:00:00.000Z",
      );
    });

    it("should number exported pets starting from one", async () => {
      setupQueries(
        [
          createPet({ _id: "pet-1", name: "Mikado" }),
          createPet({ _id: "pet-2", name: "Luna" }),
        ],
        [],
      );

      await service.exportPetData(userId);

      const petsCsv = getCsvText(getEntries(), "pets.csv");

      expect(petsCsv).toContain("\r\n1,Mikado,");
      expect(petsCsv).toContain("\r\n2,Luna,");
    });

    it("should include only record CSV files for record types that have data", async () => {
      setupQueries(
        [createPet()],
        [
          createRecord("Vaccination", {
            vaccineName: "Rabies",
            manufacturer: "Zoetis",
          }),
          createRecord("Medication", {
            medicationName: "Amoxicillin",
            dosage: "5 mg",
          }),
        ],
      );

      await service.exportPetData(userId);

      const names = getEntries().map((entry) => entry.name);

      expect(names).toContain("pets.csv");
      expect(names).toContain("Record/Vaccination.csv");
      expect(names).toContain("Record/Medication.csv");
      expect(names).not.toContain("Record/Treatment.csv");
      expect(names).not.toContain("Record/Observation.csv");
    });

    it("should export vaccination-specific fields", async () => {
      setupQueries(
        [createPet()],
        [
          createRecord("Vaccination", {
            vaccineName: "Rabies",
            manufacturer: "Zoetis",
            batchNumber: "BATCH-001",
            nextDueDate: new Date("2027-09-15T00:00:00.000Z"),
          }),
        ],
      );

      await service.exportPetData(userId);

      const csv = getCsvText(getEntries(), "Record/Vaccination.csv");

      expect(csv).toContain(
        "record_number,pet_name,created_by_name,title,record_date,notes,created_at,updated_at,vaccine_name,manufacturer,batch_number,next_due_date",
      );
      expect(csv).toContain(
        "1,Mikado,Test User,Vaccination record,2026-09-15T00:00:00.000Z,Sample notes,2026-09-15T01:00:00.000Z,2026-09-15T02:00:00.000Z,Rabies,Zoetis,BATCH-001,2027-09-15T00:00:00.000Z",
      );
    });

    it("should export the specific fields for every supported record type", async () => {
      const records = [
        createRecord("Vaccination", {
          vaccineName: "Rabies",
          manufacturer: "Zoetis",
          batchNumber: "B001",
          nextDueDate: "2027-09-15",
        }),
        createRecord("Medical Examination", {
          findings: "Normal",
          diagnosis: "Healthy",
        }),
        createRecord("Treatment", {
          treatmentName: "Wound cleaning",
          description: "Cleaned the wound",
        }),
        createRecord("Medication", {
          medicationName: "Amoxicillin",
          dosage: "5 mg",
          frequency: "Twice daily",
          duration: "7 days",
        }),
        createRecord("Laboratory Test", {
          testName: "CBC",
          results: "Normal",
        }),
        createRecord("Procedure", {
          procedureName: "Dental cleaning",
          procedureType: "Preventive",
          description: "Routine cleaning",
        }),
        createRecord("Observation", {
          symptoms: "Mild coughing",
          category: "Respiratory",
        }),
      ];

      setupQueries([createPet()], records);

      await service.exportPetData(userId);

      const entries = getEntries();

      expect(getCsvText(entries, "Record/Medical Examination.csv")).toContain(
        "findings,diagnosis",
      );
      expect(getCsvText(entries, "Record/Medical Examination.csv")).toContain(
        "Normal,Healthy",
      );

      expect(getCsvText(entries, "Record/Treatment.csv")).toContain(
        "treatment_name,description",
      );
      expect(getCsvText(entries, "Record/Treatment.csv")).toContain(
        "Wound cleaning,Cleaned the wound",
      );

      expect(getCsvText(entries, "Record/Medication.csv")).toContain(
        "medication_name,dosage,frequency,duration",
      );
      expect(getCsvText(entries, "Record/Medication.csv")).toContain(
        "Amoxicillin,5 mg,Twice daily,7 days",
      );

      expect(getCsvText(entries, "Record/Laboratory Test.csv")).toContain(
        "test_name,results",
      );
      expect(getCsvText(entries, "Record/Laboratory Test.csv")).toContain(
        "CBC,Normal",
      );

      expect(getCsvText(entries, "Record/Procedure.csv")).toContain(
        "procedure_name,procedure_type,description",
      );
      expect(getCsvText(entries, "Record/Procedure.csv")).toContain(
        "Dental cleaning,Preventive,Routine cleaning",
      );

      expect(getCsvText(entries, "Record/Observation.csv")).toContain(
        "symptoms,category",
      );
      expect(getCsvText(entries, "Record/Observation.csv")).toContain(
        "Mild coughing,Respiratory",
      );
    });

    it("should number records independently within each record type", async () => {
      setupQueries(
        [createPet()],
        [
          createRecord("Vaccination", {
            _id: "vaccine-1",
            title: "First vaccine",
            vaccineName: "Rabies",
          }),
          createRecord("Vaccination", {
            _id: "vaccine-2",
            title: "Second vaccine",
            vaccineName: "5-in-1",
          }),
          createRecord("Treatment", {
            title: "First treatment",
            treatmentName: "Wound care",
          }),
        ],
      );

      await service.exportPetData(userId);

      const entries = getEntries();
      const vaccinationCsv = getCsvText(entries, "Record/Vaccination.csv");
      const treatmentCsv = getCsvText(entries, "Record/Treatment.csv");

      expect(vaccinationCsv).toContain("\r\n1,Mikado,");
      expect(vaccinationCsv).toContain("\r\n2,Mikado,");
      expect(treatmentCsv).toContain("\r\n1,Mikado,");
    });

    it("should escape commas, quotes, and newlines in CSV values", async () => {
      setupQueries(
        [
          createPet({
            name: 'Mikado, "Miki"',
            biography: "First line\nSecond line",
          }),
        ],
        [],
      );

      await service.exportPetData(userId);

      const petsCsv = getCsvText(getEntries(), "pets.csv");

      expect(petsCsv).toContain('"Mikado, ""Miki"""');
      expect(petsCsv).toContain('"First line\nSecond line"');
    });

    it("should export null and undefined values as empty fields", async () => {
      setupQueries(
        [
          createPet({
            breed: null,
            biography: undefined,
          }),
        ],
        [],
      );

      await service.exportPetData(userId);

      const petsCsv = getCsvText(getEntries(), "pets.csv");
      expect(petsCsv).toContain("Mikado,Cat,,");
    });

    it("should leave missing populated pet and creator details empty", async () => {
      setupQueries(
        [createPet()],
        [
          createRecord("Vaccination", {
            petId: null,
            userId: null,
            vaccineName: "Rabies",
          }),
        ],
      );

      await service.exportPetData(userId);

      const vaccinationCsv = getCsvText(getEntries(), "Record/Vaccination.csv");

      expect(vaccinationCsv).toContain(
        "1,, ,Vaccination record".replace(",, ,", ",,,"),
      );
    });

    it("should return the ZIP buffer produced by createZip", async () => {
      const expectedBuffer = Buffer.from("expected archive");
      mockCreateZip.mockReturnValue(expectedBuffer);
      setupQueries([], []);

      const result = await service.exportPetData(userId);

      expect(result).toBe(expectedBuffer);
    });

    it("should propagate pet query errors", async () => {
      mockPetFind.mockReturnValue({
        sort: vi.fn().mockReturnValue({
          lean: vi.fn().mockRejectedValue(new Error("Pet query failed")),
        }),
      });

      await expect(service.exportPetData(userId)).rejects.toThrow(
        "Pet query failed",
      );

      expect(mockRecordFind).not.toHaveBeenCalled();
      expect(mockCreateZip).not.toHaveBeenCalled();
    });

    it("should propagate record query errors", async () => {
      mockPetFind.mockReturnValue({
        sort: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue([createPet()]),
        }),
      });

      mockRecordFind.mockReturnValue({
        sort: vi.fn().mockReturnValue({
          populate: vi.fn().mockReturnValue({
            populate: vi.fn().mockReturnValue({
              lean: vi.fn().mockRejectedValue(new Error("Record query failed")),
            }),
          }),
        }),
      });

      await expect(service.exportPetData(userId)).rejects.toThrow(
        "Record query failed",
      );

      expect(mockCreateZip).not.toHaveBeenCalled();
    });

    it("should propagate ZIP creation errors", async () => {
      setupQueries([], []);

      mockCreateZip.mockImplementation(() => {
        throw new Error("ZIP creation failed");
      });

      await expect(service.exportPetData(userId)).rejects.toThrow(
        "ZIP creation failed",
      );
    });
  });
});
