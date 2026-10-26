import { beforeEach, describe, expect, it, vi } from "vitest";
import { Types } from "mongoose";

const {
  mockPetFindById,
  mockPetUpdateOne,
  mockRecordCreate,
  mockRecordFindById,
  mockRecordFind,
  mockRecordFindOne,
  mockRecordCountDocuments,
  mockRecordDeleteOne,
  mockRecordDeleteMany,
  mockRecordAggregate,
  mockHasVetAccess,
  mockUploadFile,
  mockDeleteFileByPublicId,
  mockCreatePrivateDownloadUrl,
  mockWriteAuditLog,
  mockAuditAction,
  mockPrepareRequest,
  mockAssertSelection,
} = vi.hoisted(() => ({
  mockPetFindById: vi.fn(),
  mockPetUpdateOne: vi.fn(),
  mockRecordCreate: vi.fn(),
  mockRecordFindById: vi.fn(),
  mockRecordFind: vi.fn(),
  mockRecordFindOne: vi.fn(),
  mockRecordCountDocuments: vi.fn(),
  mockRecordDeleteOne: vi.fn(),
  mockRecordDeleteMany: vi.fn(),
  mockRecordAggregate: vi.fn(),
  mockHasVetAccess: vi.fn(),
  mockUploadFile: vi.fn(),
  mockDeleteFileByPublicId: vi.fn(),
  mockCreatePrivateDownloadUrl: vi.fn(),
  mockWriteAuditLog: vi.fn(),
  mockAuditAction: vi.fn((action: string) => action),
  mockPrepareRequest: vi.fn(),
  mockAssertSelection: vi.fn(),
}));

vi.mock("tsyringe", () => ({
  inject: () => () => undefined,
  injectable: () => (target: unknown) => target,
}));

vi.mock("../pet/pet.model.js", () => ({
  PetModel: {
    findById: mockPetFindById,
    updateOne: mockPetUpdateOne,
  },
}));

vi.mock("./record.model.js", () => ({
  RecordModel: {
    create: mockRecordCreate,
    findById: mockRecordFindById,
    find: mockRecordFind,
    findOne: mockRecordFindOne,
    countDocuments: mockRecordCountDocuments,
    deleteOne: mockRecordDeleteOne,
    deleteMany: mockRecordDeleteMany,
    aggregate: mockRecordAggregate,
  },
}));

vi.mock("../../lib/upload.service.js", () => ({
  UploadService: class UploadService {
    uploadFile = mockUploadFile;
    deleteFileByPublicId = mockDeleteFileByPublicId;
    createPrivateDownloadUrl = mockCreatePrivateDownloadUrl;
  },
}));

vi.mock("../audit-log/audit-log.service.js", () => ({
  AuditLogService: class AuditLogService {},
}));

vi.mock("../vaccines/vaccine.service.js", () => ({
  VaccineService: class VaccineService {
    prepareRequest = mockPrepareRequest;
    assertSelection = mockAssertSelection;
  },
}));

vi.mock("../sharing/sharing.policy.js", () => ({
  hasVetAccess: mockHasVetAccess,
}));

vi.mock("../audit-log/audit-log.helper.js", () => ({
  writeAuditLog: mockWriteAuditLog,
  auditAction: mockAuditAction,
}));

import { RecordService } from "./record.service.js";

const ownerId = new Types.ObjectId().toString();
const otherOwnerId = new Types.ObjectId().toString();
const vetId = new Types.ObjectId().toString();
const adminId = new Types.ObjectId().toString();
const petId = new Types.ObjectId().toString();
const recordId = new Types.ObjectId().toString();
const attachmentId = new Types.ObjectId().toString();

const owner = { userId: ownerId, role: "OWNER" } as any;
const otherOwner = { userId: otherOwnerId, role: "OWNER" } as any;
const vet = { userId: vetId, role: "VETERINARIAN" } as any;
const admin = { userId: adminId, role: "ADMIN" } as any;

const recordDate = new Date("2026-09-30T00:00:00.000Z");

const createRecord = (overrides: Record<string, any> = {}) => {
  const record: Record<string, any> = {
    _id: new Types.ObjectId(recordId),
    petId: new Types.ObjectId(petId),
    userId: new Types.ObjectId(ownerId),
    type: "Observation",
    title: "Follow-up checkup",
    recordDate,
    notes: "Pet is doing well",
    weight: 4.5,
    symptoms: "No unusual symptoms",
    category: "Appearance",
    attachments: [],
    toObject: vi.fn(),
    get: vi.fn(),
    set: vi.fn(),
    save: vi.fn(),
    populate: vi.fn(),
    deleteOne: vi.fn(),
  };

  record.toObject.mockImplementation(() => ({
    _id: record._id,
    petId: record.petId,
    userId: record.userId,
    type: record.type,
    title: record.title,
    recordDate: record.recordDate,
    notes: record.notes,
    weight: record.weight,
    attachments: record.attachments,
    symptoms: record.symptoms,
    category: record.category,
    vaccineName: record.vaccineName,
    manufacturer: record.manufacturer,
    batchNumber: record.batchNumber,
    nextDueDate: record.nextDueDate,
    metadata: record.metadata,
    isVerified: record.isVerified,
  }));

  record.get.mockImplementation((key: string) => record[key]);

  record.set.mockImplementation((values: Record<string, any>) => {
    Object.assign(record, values);
  });

  record.save.mockResolvedValue(record);
  record.populate.mockResolvedValue(record);
  record.deleteOne.mockResolvedValue({
    acknowledged: true,
    deletedCount: 1,
  });

  Object.assign(record, overrides);

  return record;
};

const createService = () => {
  const uploadService = {
    uploadFile: mockUploadFile,
    deleteFileByPublicId: mockDeleteFileByPublicId,
    createPrivateDownloadUrl: mockCreatePrivateDownloadUrl,
  };

  const auditLogService = {};
  const vaccineService = {
    prepareRequest: mockPrepareRequest,
    assertSelection: mockAssertSelection,
  };

  return {
    service: new RecordService(
      uploadService as never,
      auditLogService as never,
      vaccineService as never,
    ),
    uploadService,
    auditLogService,
    vaccineService,
  };
};

const setupPetAccess = (overrides: Record<string, any> = {}) => {
  const query = {
    select: vi.fn(),
    lean: vi.fn(),
  };

  query.select.mockReturnValue(query);
  query.lean.mockResolvedValue({
    _id: new Types.ObjectId(petId),
    userId: new Types.ObjectId(ownerId),
    species: "Cat",
    ...overrides,
  });

  mockPetFindById.mockReturnValue(query);

  return query;
};

const setupRecordFindById = (record: any) => {
  mockRecordFindById.mockResolvedValue(record);
};

const defaultFilters = (overrides: Record<string, any> = {}) => ({
  page: 1,
  limit: 10,
  sortOrder: "desc",
  ...overrides,
});

const setupRecordFind = (records: unknown[], total = records.length) => {
  const query = {
    select: vi.fn(),
    sort: vi.fn(),
    skip: vi.fn(),
    limit: vi.fn(),
    populate: vi.fn(),
    lean: vi.fn(),
  };

  query.select.mockReturnValue(query);
  query.sort.mockReturnValue(query);
  query.skip.mockReturnValue(query);
  query.limit.mockReturnValue(query);
  query.populate.mockReturnValue(query);
  query.lean.mockResolvedValue(records);

  mockRecordFind.mockReturnValue(query);
  mockRecordCountDocuments.mockResolvedValue(total);

  return query;
};

const setupRecordFindOne = (record: any) => {
  const query = {
    sort: vi.fn(),
  };

  query.sort.mockResolvedValue(record);
  mockRecordFindOne.mockReturnValue(query);

  return query;
};

describe("RecordService", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockHasVetAccess.mockResolvedValue(true);

    mockPetUpdateOne.mockResolvedValue({
      acknowledged: true,
      modifiedCount: 1,
    });

    mockUploadFile.mockResolvedValue({
      public_id: "pawketdoc/record_attachments/file-1",
      resource_type: "image",
      format: "jpg",
      secure_url: "https://example.com/file.jpg",
    });

    mockDeleteFileByPublicId.mockResolvedValue({ result: "ok" });
    mockCreatePrivateDownloadUrl.mockReturnValue(
      "https://example.com/private-download",
    );

    mockWriteAuditLog.mockResolvedValue(undefined);
    mockAuditAction.mockImplementation((action: string) => action);

    mockAssertSelection.mockResolvedValue(undefined);
    mockPrepareRequest.mockResolvedValue(undefined);

    mockRecordDeleteOne.mockResolvedValue({
      acknowledged: true,
      deletedCount: 1,
    });

    mockRecordDeleteMany.mockResolvedValue({
      acknowledged: true,
      deletedCount: 1,
    });

    mockRecordAggregate.mockResolvedValue([]);

    setupRecordFindOne(null);
    setupPetAccess();
  });

  describe("create", () => {
    const payload = {
      petId,
      type: "Observation",
      title: "Follow-up checkup",
      recordDate,
      notes: "Pet is doing well",
      weight: 4.5,
      symptoms: "No unusual symptoms",
      category: "Appearance",
    } as any;

    it("should create a record when the owner has access to the pet", async () => {
      const record = createRecord();
      mockRecordCreate.mockResolvedValue(record);

      const { service } = createService();

      const result = await service.create(payload, owner);

      expect(mockPetFindById).toHaveBeenCalledWith(petId);
      expect(mockRecordCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          ...payload,
          userId: expect.any(Types.ObjectId),
        }),
      );

      expect(result).toBe(record);

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "CREATE",
        "Record",
        record._id.toString(),
        {
          recordType: "Observation",
          petId,
        },
      );
    });

    it("should reject an invalid pet ID", async () => {
      const { service } = createService();

      await expect(
        service.create({ ...payload, petId: "invalid-id" }, owner),
      ).rejects.toMatchObject({
        status: 400,
        message: "Invalid pet ID",
      });

      expect(mockRecordCreate).not.toHaveBeenCalled();
    });

    it("should reject when the pet does not exist", async () => {
      const query = setupPetAccess();
      query.lean.mockResolvedValue(null);

      const { service } = createService();

      await expect(service.create(payload, owner)).rejects.toMatchObject({
        status: 404,
        message: "Pet not found",
      });

      expect(mockRecordCreate).not.toHaveBeenCalled();
    });

    it("should reject an owner who does not own the pet", async () => {
      setupPetAccess({ userId: new Types.ObjectId(otherOwnerId) });

      const { service } = createService();

      await expect(service.create(payload, owner)).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });

      expect(mockRecordCreate).not.toHaveBeenCalled();
    });

    it("should reject a veterinarian who does not have access", async () => {
      mockHasVetAccess.mockResolvedValue(false);

      const { service } = createService();

      await expect(service.create(payload, vet)).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });
    });

    it("should allow an administrator through the pet access checks", async () => {
      const record = createRecord({ userId: new Types.ObjectId(adminId) });
      mockRecordCreate.mockResolvedValue(record);

      const { service } = createService();

      await expect(service.create(payload, admin)).resolves.toBe(record);
    });

    it("should omit newVaccine from the saved record payload", async () => {
      const record = createRecord({ type: "Vaccination" });
      mockRecordCreate.mockResolvedValue(record);

      const vaccinePayload = {
        petId,
        type: "Vaccination",
        title: "Rabies vaccination",
        recordDate,
        notes: "Routine vaccination",
        weight: 4.5,
        vaccineName: "Rabies",
        manufacturer: "Zoetis",
        batchNumber: "RAB-001",
        newVaccine: undefined,
      } as any;

      const { service } = createService();

      await service.create(vaccinePayload, owner);

      expect(mockRecordCreate.mock.calls[0]![0]).not.toHaveProperty(
        "newVaccine",
      );

      expect(mockAssertSelection).toHaveBeenCalledWith(
        "Cat",
        "Rabies",
        "Zoetis",
      );
    });

    it("should prepare a new vaccine request when newVaccine is supplied", async () => {
      const record = createRecord({ type: "Vaccination" });

      const vaccineRequest = {
        requestRecordId: undefined,
        save: vi.fn().mockResolvedValue(undefined),
        deleteOne: vi.fn().mockResolvedValue(undefined),
      };

      mockRecordCreate.mockResolvedValue(record);
      mockPrepareRequest.mockResolvedValue(vaccineRequest);

      const vaccinePayload = {
        petId,
        type: "Vaccination",
        title: "Rabies vaccination",
        recordDate,
        notes: "Routine vaccination",
        weight: 4.5,
        vaccineName: "Rabies",
        manufacturer: "Zoetis",
        batchNumber: "RAB-001",
        newVaccine: { name: "Rabies", manufacturer: "Zoetis" },
      } as any;

      const { service } = createService();

      await service.create(vaccinePayload, owner);

      expect(mockPrepareRequest).toHaveBeenCalledWith(
        vaccinePayload.newVaccine,
        "Cat",
        "Rabies",
        "Zoetis",
        owner,
      );

      expect(vaccineRequest.save).toHaveBeenCalledOnce();
      expect(vaccineRequest.requestRecordId).toBe(record._id);
    });

    it("should delete the record and vaccine request if saving the request fails", async () => {
      const record = createRecord({ type: "Vaccination" });

      const vaccineRequest = {
        save: vi.fn().mockRejectedValue(new Error("Request save failed")),
        deleteOne: vi.fn().mockResolvedValue(undefined),
      };

      mockRecordCreate.mockResolvedValue(record);
      mockPrepareRequest.mockResolvedValue(vaccineRequest);

      const { service } = createService();

      await expect(
        service.create(
          {
            petId,
            type: "Vaccination",
            title: "Rabies vaccination",
            recordDate,
            notes: "Routine vaccination",
            weight: 4.5,
            vaccineName: "Rabies",
            manufacturer: "Zoetis",
            batchNumber: "RAB-001",
            newVaccine: { name: "Rabies" },
          } as any,
          owner,
        ),
      ).rejects.toThrow("Request save failed");

      expect(vaccineRequest.deleteOne).toHaveBeenCalledOnce();
      expect(mockRecordDeleteOne).toHaveBeenCalledWith({ _id: record._id });
    });

    it("should propagate record creation errors", async () => {
      mockRecordCreate.mockRejectedValue(new Error("Create failed"));

      const { service } = createService();

      await expect(service.create(payload, owner)).rejects.toThrow(
        "Create failed",
      );
    });

    it("should propagate audit logging errors", async () => {
      mockRecordCreate.mockResolvedValue(createRecord());
      mockWriteAuditLog.mockRejectedValue(new Error("Audit failed"));

      const { service } = createService();

      await expect(service.create(payload, owner)).rejects.toThrow(
        "Audit failed",
      );
    });
  });

  describe("delete", () => {
    it("should delete a record created by the requester", async () => {
      const record = createRecord();
      setupRecordFindById(record);

      const { service } = createService();

      await service.delete(recordId, owner);

      expect(mockRecordDeleteOne).toHaveBeenCalledWith({ _id: recordId });

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "DELETE",
        "Record",
        recordId,
        {
          recordType: record.type,
          petId,
        },
      );
    });

    it("should reject when the record does not exist", async () => {
      mockRecordFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(service.delete(recordId, owner)).rejects.toMatchObject({
        status: 404,
        message: "Record not found",
      });
    });

    it("should reject when the requester did not create the record", async () => {
      setupRecordFindById(
        createRecord({ userId: new Types.ObjectId(otherOwnerId) }),
      );

      const { service } = createService();

      await expect(service.delete(recordId, owner)).rejects.toMatchObject({
        status: 403,
        message: "You do not have permission to delete this record",
      });

      expect(mockRecordDeleteOne).not.toHaveBeenCalled();
    });

    it("should reject when the requester cannot access the pet", async () => {
      setupRecordFindById(createRecord());
      setupPetAccess({ userId: new Types.ObjectId(otherOwnerId) });

      const { service } = createService();

      await expect(service.delete(recordId, owner)).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });
    });
  });

  describe("deleteAllByUserId", () => {
    it("should delete all records belonging to a user", async () => {
      const { service } = createService();

      await service.deleteAllByUserId(ownerId);

      expect(mockRecordDeleteMany).toHaveBeenCalledWith({
        userId: new Types.ObjectId(ownerId),
      });
    });

    it("should propagate database errors", async () => {
      mockRecordDeleteMany.mockRejectedValue(new Error("Delete failed"));

      const { service } = createService();

      await expect(service.deleteAllByUserId(ownerId)).rejects.toThrow(
        "Delete failed",
      );
    });
  });

  describe("findByPet", () => {
    it("should return records and pagination metadata", async () => {
      const records = [createRecord()];
      const query = setupRecordFind(records, 21);

      const { service } = createService();

      const result = await service.findByPet(
        petId,
        defaultFilters({ page: 2, limit: 10 }) as any,
        owner,
      );

      expect(query.sort).toHaveBeenCalledWith({ recordDate: -1 });
      expect(query.skip).toHaveBeenCalledWith(10);
      expect(query.limit).toHaveBeenCalledWith(10);
      expect(query.populate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName role isVerified",
      );

      expect(result).toEqual({
        records,
        pagination: {
          page: 2,
          limit: 10,
          total: 21,
          pages: 3,
        },
      });
    });

    it("should apply record type, creator, date, and search filters", async () => {
      setupRecordFind([], 0);

      const { service } = createService();

      await service.findByPet(
        petId,
        defaultFilters({
          type: "Vaccination",
          createdBy: ownerId,
          fromDate: new Date("2026-01-01"),
          toDate: new Date("2026-12-31"),
          search: "rabies.*",
        }) as any,
        owner,
      );

      expect(mockRecordFind).toHaveBeenCalledWith(
        expect.objectContaining({
          petId,
          type: "Vaccination",
          userId: ownerId,
          recordDate: {
            $gte: new Date("2026-01-01"),
            $lte: new Date("2026-12-31"),
          },
          $or: [
            { title: { $regex: "rabies\\.\\*", $options: "i" } },
            { notes: { $regex: "rabies\\.\\*", $options: "i" } },
          ],
        }),
      );
    });

    it("should use ascending sort when requested", async () => {
      const query = setupRecordFind([], 0);

      const { service } = createService();

      await service.findByPet(
        petId,
        defaultFilters({ sortOrder: "asc" }) as any,
        owner,
      );

      expect(query.sort).toHaveBeenCalledWith({ recordDate: 1 });
    });

    it("should reject access to another owner's pet", async () => {
      setupPetAccess({ userId: new Types.ObjectId(otherOwnerId) });

      const { service } = createService();

      await expect(
        service.findByPet(petId, defaultFilters() as any, owner),
      ).rejects.toMatchObject({ status: 403 });

      expect(mockRecordFind).not.toHaveBeenCalled();
    });
  });

  describe("findByPetWithoutOwnershipCheck", () => {
    it("should return records without checking pet ownership", async () => {
      const records = [createRecord()];
      const query = setupRecordFind(records, 1);

      const { service } = createService();

      const result = await service.findByPetWithoutOwnershipCheck(
        petId,
        defaultFilters() as any,
      );

      expect(mockRecordFind).toHaveBeenCalledWith({ petId });
      expect(query.select).toHaveBeenCalledWith(
        "-attachments.publicId -attachments.resourceType -attachments.format -__v",
      );
      expect(query.sort).toHaveBeenCalledWith({ recordDate: -1 });
      expect(query.populate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName role",
      );
      expect(mockPetFindById).not.toHaveBeenCalled();
      expect(result.records).toBe(records);
      expect(result.pagination.total).toBe(1);
    });

    it("should apply filters and ascending sort", async () => {
      const query = setupRecordFind([], 0);

      const { service } = createService();

      await service.findByPetWithoutOwnershipCheck(
        petId,
        defaultFilters({
          type: "Observation",
          createdBy: ownerId,
          fromDate: recordDate,
          search: "checkup",
          sortOrder: "asc",
        }) as any,
      );

      expect(mockRecordFind).toHaveBeenCalledWith(
        expect.objectContaining({
          petId,
          type: "Observation",
          userId: ownerId,
          recordDate: { $gte: recordDate },
          $or: [
            { title: { $regex: "checkup", $options: "i" } },
            { notes: { $regex: "checkup", $options: "i" } },
          ],
        }),
      );

      expect(query.select).toHaveBeenCalledWith(
        "-attachments.publicId -attachments.resourceType -attachments.format -__v",
      );
      expect(query.sort).toHaveBeenCalledWith({ recordDate: 1 });
    });
  });

  describe("findAllByUserId", () => {
    it("should return records and populate pet details", async () => {
      const records = [createRecord()];
      const query = setupRecordFind(records, 4);

      const { service } = createService();

      const result = await service.findAllByUserId(
        ownerId,
        defaultFilters() as any,
      );

      expect(mockRecordFind).toHaveBeenCalledWith({ userId: ownerId });
      expect(query.populate).toHaveBeenCalledWith("petId", "name photoUrl");

      expect(result.pagination).toEqual({
        page: 1,
        limit: 10,
        total: 4,
        pages: 1,
      });
    });

    it("should apply optional filters", async () => {
      setupRecordFind([], 0);

      const { service } = createService();

      await service.findAllByUserId(
        ownerId,
        defaultFilters({
          type: "Vaccination",
          createdBy: otherOwnerId,
          toDate: recordDate,
          search: "rabies",
        }) as any,
      );

      expect(mockRecordFind).toHaveBeenCalledWith(
        expect.objectContaining({
          userId: otherOwnerId,
          type: "Vaccination",
          recordDate: { $lte: recordDate },
          $or: [
            { title: { $regex: "rabies", $options: "i" } },
            { notes: { $regex: "rabies", $options: "i" } },
          ],
        }),
      );
    });
  });

  describe("findById", () => {
    it("should return a record with edit and delete permissions for its creator", async () => {
      const record = createRecord();
      setupRecordFindById(record);

      const { service } = createService();

      const result = await service.findById(recordId, owner);

      expect(record.populate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName role isVerified",
      );

      expect(result.permissions).toEqual({
        canEdit: true,
        canDelete: true,
      });
    });

    it("should reject an invalid record ID", async () => {
      const { service } = createService();

      await expect(service.findById("invalid-id", owner)).rejects.toMatchObject(
        {
          status: 400,
          message: "Invalid record ID",
        },
      );
    });

    it("should reject when the record does not exist", async () => {
      mockRecordFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(service.findById(recordId, owner)).rejects.toMatchObject({
        status: 404,
        message: "Record not found",
      });
    });

    it("should allow a non-creator with pet access to view a record without edit permissions", async () => {
      const record = createRecord({
        userId: new Types.ObjectId(otherOwnerId),
      });

      setupRecordFindById(record);

      const { service } = createService();

      const result = await service.findById(recordId, owner);

      expect(result.permissions).toEqual({
        canEdit: false,
        canDelete: false,
      });
    });

    it("should return creator permissions as false if pet access has been revoked", async () => {
      const record = createRecord();
      setupRecordFindById(record);
      setupPetAccess({ userId: new Types.ObjectId(otherOwnerId) });

      const { service } = createService();

      const result = await service.findById(recordId, owner);

      expect(result.permissions).toEqual({
        canEdit: false,
        canDelete: false,
      });
    });
  });

  describe("findByIdForSharing", () => {
    it("should return a record populated with creator details", async () => {
      const record = createRecord();
      setupRecordFindById(record);

      const { service } = createService();

      await expect(service.findByIdForSharing(recordId)).resolves.toBe(record);

      expect(record.populate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName role isVerified",
      );
    });

    it("should reject when the record does not exist", async () => {
      mockRecordFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(service.findByIdForSharing(recordId)).rejects.toMatchObject({
        status: 404,
      });
    });
  });

  describe("update", () => {
    const validObservationRecord = (overrides: Record<string, any> = {}) =>
      createRecord({
        type: "Observation",
        title: "Follow-up checkup",
        recordDate,
        notes: "Pet is doing well",
        weight: 4.5,
        symptoms: "No unusual symptoms",
        category: "Appearance",
        ...overrides,
      });

    it("should update valid fields and save the record", async () => {
      const record = validObservationRecord();
      setupRecordFindById(record);

      const { service } = createService();

      const result = await service.update(
        recordId,
        { title: "Updated title" } as any,
        owner,
      );

      expect(record.set).toHaveBeenCalledWith({ title: "Updated title" });
      expect(record.save).toHaveBeenCalledOnce();
      expect(result).toBe(record);

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "UPDATE",
        "Record",
        recordId,
        {
          recordType: "Observation",
          petId,
          changedFields: ["title"],
        },
      );
    });

    it("should reject an invalid record ID", async () => {
      const { service } = createService();

      await expect(
        service.update("invalid-id", { title: "Updated" } as any, owner),
      ).rejects.toMatchObject({ status: 400 });
    });

    it("should reject when the record does not exist", async () => {
      mockRecordFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(
        service.update(recordId, { title: "Updated" } as any, owner),
      ).rejects.toMatchObject({ status: 404 });
    });

    it("should reject a user who is not the record creator", async () => {
      const record = validObservationRecord({
        userId: new Types.ObjectId(otherOwnerId),
      });

      setupRecordFindById(record);

      const { service } = createService();

      await expect(
        service.update(recordId, { title: "Updated title" } as any, owner),
      ).rejects.toMatchObject({
        status: 403,
        message: "Only the record creator can modify this record",
      });

      expect(record.set).not.toHaveBeenCalled();
      expect(record.save).not.toHaveBeenCalled();
    });

    it("should not write an audit log when the update makes no changes", async () => {
      const record = validObservationRecord();
      setupRecordFindById(record);

      const { service } = createService();

      await service.update(recordId, { title: record.title } as any, owner);

      expect(record.save).toHaveBeenCalledOnce();
      expect(mockWriteAuditLog).not.toHaveBeenCalled();
    });

    it("should propagate save errors after validation", async () => {
      const record = validObservationRecord();
      record.save.mockRejectedValue(new Error("Save failed"));

      setupRecordFindById(record);

      const { service } = createService();

      await expect(
        service.update(recordId, { title: "Updated title" } as any, owner),
      ).rejects.toThrow("Save failed");
    });
  });

  describe("addAttachments", () => {
    const file = {
      buffer: Buffer.from("file content"),
      originalname: "report.jpg",
      mimetype: "image/jpeg",
    } as Express.Multer.File;

    it("should upload attachments and save them to the record", async () => {
      const record = createRecord();
      setupRecordFindById(record);

      const { service } = createService();

      await service.addAttachments(recordId, [file], owner);

      expect(mockUploadFile).toHaveBeenCalledWith(
        file.buffer,
        "pawketdoc/record_attachments",
      );

      expect(record.attachments).toContainEqual(
        expect.objectContaining({
          publicId: "pawketdoc/record_attachments/file-1",
          fileName: "report.jpg",
          mimeType: "image/jpeg",
          resourceType: "image",
          format: "jpg",
        }),
      );

      expect(record.save).toHaveBeenCalledOnce();
    });

    it("should reject an invalid record ID", async () => {
      const { service } = createService();

      await expect(
        service.addAttachments("invalid-id", [file], owner),
      ).rejects.toMatchObject({ status: 400 });
    });

    it("should reject an empty file list", async () => {
      const { service } = createService();

      await expect(
        service.addAttachments(recordId, [], owner),
      ).rejects.toMatchObject({
        status: 400,
        message: "No files were provided",
      });
    });

    it("should reject when the record does not exist", async () => {
      mockRecordFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(
        service.addAttachments(recordId, [file], owner),
      ).rejects.toMatchObject({ status: 404 });
    });

    it("should reject attachment uploads from a non-creator", async () => {
      setupRecordFindById(
        createRecord({ userId: new Types.ObjectId(otherOwnerId) }),
      );

      const { service } = createService();

      await expect(
        service.addAttachments(recordId, [file], owner),
      ).rejects.toMatchObject({ status: 403 });
    });

    it("should clean up previously uploaded files if a later upload fails", async () => {
      const record = createRecord();
      setupRecordFindById(record);

      mockUploadFile
        .mockResolvedValueOnce({
          public_id: "file-1",
          resource_type: "image",
          format: "jpg",
        })
        .mockRejectedValueOnce(new Error("Upload failed"));

      const { service } = createService();

      await expect(
        service.addAttachments(recordId, [file, file], owner),
      ).rejects.toThrow("Upload failed");

      expect(mockDeleteFileByPublicId).toHaveBeenCalledWith("file-1", "image");
      expect(record.save).not.toHaveBeenCalled();
    });

    it("should clean up uploads if saving the record fails", async () => {
      const record = createRecord();
      record.save.mockRejectedValue(new Error("Save failed"));

      setupRecordFindById(record);

      const { service } = createService();

      await expect(
        service.addAttachments(recordId, [file], owner),
      ).rejects.toThrow("Save failed");

      expect(mockDeleteFileByPublicId).toHaveBeenCalledWith(
        "pawketdoc/record_attachments/file-1",
        "image",
      );
    });
  });

  describe("getAttachmentDownloadUrl", () => {
    it("should return a private download URL for an attachment", async () => {
      const record = createRecord({
        attachments: [
          {
            _id: new Types.ObjectId(attachmentId),
            publicId: "private/report",
            fileName: "report.pdf",
            mimeType: "application/pdf",
            resourceType: "raw",
            format: "pdf",
          },
        ],
      });

      setupRecordFindById(record);

      const { service } = createService();

      const result = await service.getAttachmentDownloadUrl(
        recordId,
        attachmentId,
        owner,
      );

      expect(result).toEqual({
        fileName: "report.pdf",
        mimeType: "application/pdf",
        url: "https://example.com/private-download",
        expiresIn: 300,
      });

      expect(mockCreatePrivateDownloadUrl).toHaveBeenCalledWith(
        "private/report",
        "pdf",
        "raw",
      );
    });

    it("should reject an invalid attachment ID", async () => {
      const { service } = createService();

      await expect(
        service.getAttachmentDownloadUrl(recordId, "bad-id", owner),
      ).rejects.toMatchObject({ status: 400 });
    });

    it("should reject when the attachment does not exist", async () => {
      setupRecordFindById(createRecord({ attachments: [] }));

      const { service } = createService();

      await expect(
        service.getAttachmentDownloadUrl(recordId, attachmentId, owner),
      ).rejects.toMatchObject({
        status: 404,
        message: "Attachment not found",
      });
    });

    it("should reject when the pet is inaccessible", async () => {
      setupRecordFindById(createRecord());
      setupPetAccess({ userId: new Types.ObjectId(otherOwnerId) });

      const { service } = createService();

      await expect(
        service.getAttachmentDownloadUrl(recordId, attachmentId, owner),
      ).rejects.toMatchObject({ status: 403 });
    });
  });

  describe("removeAttachment", () => {
    it("should remove an attachment and save the record", async () => {
      const record = createRecord({
        attachments: [
          {
            _id: new Types.ObjectId(attachmentId),
            publicId: "private/report",
            fileName: "report.pdf",
            resourceType: "raw",
          },
        ],
      });

      setupRecordFindById(record);

      const { service } = createService();

      await service.removeAttachment(recordId, attachmentId, owner);

      expect(mockDeleteFileByPublicId).toHaveBeenCalledWith(
        "private/report",
        "raw",
      );

      expect(record.attachments).toHaveLength(0);
      expect(record.save).toHaveBeenCalledOnce();
    });

    it("should reject when the attachment ID is invalid", async () => {
      const { service } = createService();

      await expect(
        service.removeAttachment(recordId, "bad-id", owner),
      ).rejects.toMatchObject({ status: 400 });
    });

    it("should reject when the attachment does not exist", async () => {
      setupRecordFindById(createRecord({ attachments: [] }));

      const { service } = createService();

      await expect(
        service.removeAttachment(recordId, attachmentId, owner),
      ).rejects.toMatchObject({ status: 404 });
    });

    it("should not remove a file if the requester is not the record creator", async () => {
      setupRecordFindById(
        createRecord({
          userId: new Types.ObjectId(otherOwnerId),
          attachments: [
            {
              _id: new Types.ObjectId(attachmentId),
              publicId: "private/report",
              resourceType: "raw",
            },
          ],
        }),
      );

      const { service } = createService();

      await expect(
        service.removeAttachment(recordId, attachmentId, owner),
      ).rejects.toMatchObject({ status: 403 });

      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
    });
  });

  describe("remove", () => {
    it("should delete attachment files, delete the record, and write an audit log", async () => {
      const record = createRecord({
        attachments: [
          { publicId: "file-1", resourceType: "image" },
          { publicId: "file-2", resourceType: "raw" },
        ],
      });

      setupRecordFindById(record);

      const { service } = createService();

      await service.remove(recordId, owner);

      expect(mockDeleteFileByPublicId).toHaveBeenCalledTimes(2);
      expect(record.deleteOne).toHaveBeenCalledOnce();

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "DELETE",
        "Record",
        recordId,
        {
          recordType: record.type,
          petId,
        },
      );
    });

    it("should reject an invalid record ID", async () => {
      const { service } = createService();

      await expect(service.remove("bad-id", owner)).rejects.toMatchObject({
        status: 400,
      });
    });

    it("should reject when the record does not exist", async () => {
      mockRecordFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(service.remove(recordId, owner)).rejects.toMatchObject({
        status: 404,
      });
    });

    it("should reject when the requester is not the creator", async () => {
      setupRecordFindById(
        createRecord({ userId: new Types.ObjectId(otherOwnerId) }),
      );

      const { service } = createService();

      await expect(service.remove(recordId, owner)).rejects.toMatchObject({
        status: 403,
      });

      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
    });

    it("should propagate attachment deletion failures", async () => {
      setupRecordFindById(
        createRecord({
          attachments: [{ publicId: "file-1", resourceType: "image" }],
        }),
      );

      mockDeleteFileByPublicId.mockRejectedValue(
        new Error("Cloudinary failed"),
      );

      const { service } = createService();

      await expect(service.remove(recordId, owner)).rejects.toThrow(
        "Cloudinary failed",
      );
    });
  });

  describe("findRecentsByOwnerId", () => {
    it("should aggregate recent records for an owner", async () => {
      const records = [{ title: "Rabies vaccination" }];
      mockRecordAggregate.mockResolvedValue(records);

      const { service } = createService();

      await expect(service.findRecentsByOwnerId(ownerId, 5)).resolves.toBe(
        records,
      );

      const pipeline = mockRecordAggregate.mock.calls[0]![0];

      expect(pipeline[0].$lookup.from).toBe("pets");
      expect(pipeline[2].$match["pet.userId"]).toEqual(
        new Types.ObjectId(ownerId),
      );
      expect(pipeline[3].$sort).toEqual({ recordDate: -1 });
      expect(pipeline[4].$limit).toBe(5);
    });

    it("should use the default limit of three", async () => {
      const { service } = createService();

      await service.findRecentsByOwnerId(ownerId);

      const pipeline = mockRecordAggregate.mock.calls[0]![0];

      expect(pipeline[4].$limit).toBe(3);
    });
  });

  describe("countByTypeAndNextDueDateGreaterThan", () => {
    it("should return the aggregate count", async () => {
      mockRecordAggregate.mockResolvedValue([{ dueSoonCount: 6 }]);

      const { service } = createService();

      await expect(
        service.countByTypeAndNextDueDateGreaterThan(
          ownerId,
          "Vaccination",
          recordDate,
        ),
      ).resolves.toBe(6);

      const pipeline = mockRecordAggregate.mock.calls[0]![0];

      expect(pipeline[2].$match).toEqual({
        "pet.userId": new Types.ObjectId(ownerId),
        type: "Vaccination",
        nextDueDate: { $gt: recordDate },
      });

      expect(pipeline[3].$count).toBe("dueSoonCount");
    });

    it("should return zero when no aggregate result exists", async () => {
      mockRecordAggregate.mockResolvedValue([]);

      const { service } = createService();

      await expect(
        service.countByTypeAndNextDueDateGreaterThan(
          ownerId,
          "Vaccination",
          recordDate,
        ),
      ).resolves.toBe(0);
    });
  });

  describe("syncPetWeight through create", () => {
    it("should update the pet weight from its latest record", async () => {
      const record = createRecord();
      mockRecordCreate.mockResolvedValue(record);

      setupRecordFindOne({
        weight: 5.2,
        recordDate,
      });

      const { service } = createService();

      await service.create(
        {
          petId,
          type: "Observation",
          title: "Weight check",
          recordDate,
          notes: "Weight measured",
          weight: 5.2,
          symptoms: "No unusual symptoms",
          category: "Appearance",
        } as any,
        owner,
      );

      expect(mockPetUpdateOne).toHaveBeenCalledWith(
        { _id: record.petId },
        {
          $set: {
            weight: 5.2,
            weightUpdatedAt: recordDate,
          },
        },
      );
    });

    it("should leave the pet weight unchanged when no latest record is found", async () => {
      mockRecordCreate.mockResolvedValue(createRecord());
      setupRecordFindOne(null);

      const { service } = createService();

      await service.create(
        {
          petId,
          type: "Observation",
          title: "Weight check",
          recordDate,
          notes: "Weight measured",
          weight: 4.5,
          symptoms: "No unusual symptoms",
          category: "Appearance",
        } as any,
        owner,
      );

      expect(mockPetUpdateOne).not.toHaveBeenCalled();
    });
  });
});
