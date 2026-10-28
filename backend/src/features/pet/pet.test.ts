import { beforeEach, describe, expect, it, vi } from "vitest";
import { Types } from "mongoose";

const {
  mockUploadFile,
  mockDeleteFileByPublicId,
  mockDeleteAllByPetId,
  mockDeleteDocumentsByPetId,
  mockDeleteRecordsByPetId,
  mockHasVetAuthoredRecords,
  mockRetainVetAuthoredRecords,
  mockDeleteSharesByPetId,
  mockExistsByUserIdAndPetId,
  mockPetCreate,
  mockPetFind,
  mockPetFindById,
  mockPetFindOne,
  mockPetCountDocuments,
  mockAccessFind,
  mockAccessCountDocuments,
  mockWriteAuditLog,
  mockAuditAction,
} = vi.hoisted(() => ({
  mockUploadFile: vi.fn(),
  mockDeleteFileByPublicId: vi.fn(),
  mockDeleteAllByPetId: vi.fn(),
  mockDeleteDocumentsByPetId: vi.fn(),
  mockDeleteRecordsByPetId: vi.fn(),
  mockHasVetAuthoredRecords: vi.fn(),
  mockRetainVetAuthoredRecords: vi.fn(),
  mockDeleteSharesByPetId: vi.fn(),
  mockExistsByUserIdAndPetId: vi.fn(),
  mockPetCreate: vi.fn(),
  mockPetFind: vi.fn(),
  mockPetFindById: vi.fn(),
  mockPetFindOne: vi.fn(),
  mockPetCountDocuments: vi.fn(),
  mockAccessFind: vi.fn(),
  mockAccessCountDocuments: vi.fn(),
  mockWriteAuditLog: vi.fn(),
  mockAuditAction: vi.fn((action: string) => action),
}));

vi.mock("tsyringe", () => ({
  inject: () => () => undefined,
  injectable: () => (target: unknown) => target,
  delay: (token: unknown) => token,
}));

vi.mock("./pet.model.js", () => ({
  PetModel: {
    create: mockPetCreate,
    find: mockPetFind,
    findById: mockPetFindById,
    findOne: mockPetFindOne,
    countDocuments: mockPetCountDocuments,
  },
}));

vi.mock("../access/access.model.js", () => ({
  AccessModel: {
    find: mockAccessFind,
    countDocuments: mockAccessCountDocuments,
  },
}));

vi.mock("../sharing/sharing.model.js", () => ({
  ShareModel: {
    deleteMany: mockDeleteSharesByPetId,
  },
}));

vi.mock("../../lib/upload.service.js", () => ({
  UploadService: class UploadService {},
}));

vi.mock("../access/access.service.js", () => ({
  AccessService: class AccessService {},
}));

vi.mock("../audit-log/audit-log.service.js", () => ({
  AuditLogService: class AuditLogService {},
}));

vi.mock("../record/record.service.js", () => ({
  RecordService: class RecordService {},
}));

vi.mock("../document/document.service.js", () => ({
  DocumentService: class DocumentService {},
}));

vi.mock("../audit-log/audit-log.helper.js", () => ({
  writeAuditLog: mockWriteAuditLog,
  auditAction: mockAuditAction,
}));

import { PetService } from "./pet.service.js";

const ownerId = new Types.ObjectId().toString();
const otherOwnerId = new Types.ObjectId().toString();
const vetId = new Types.ObjectId().toString();
const petId = new Types.ObjectId().toString();

const owner = { userId: ownerId, role: "OWNER" };
const vet = { userId: vetId, role: "VETERINARIAN" };
const admin = {
  userId: new Types.ObjectId().toString(),
  role: "ADMIN",
};

const createPet = (overrides: Record<string, any> = {}) => ({
  _id: new Types.ObjectId(petId),
  userId: new Types.ObjectId(ownerId),
  name: "Mikado",
  gender: "Male",
  birthdate: new Date("2026-08-12T00:00:00.000Z"),
  species: "Cat",
  breed: "British Shorthair",
  photoUrl: "https://example.com/pet.jpg",
  photoPublicId: undefined,
  photoResourceType: undefined,
  isNeutered: true,
  weight: 4.5,
  biography: "Friendly cat",
  createdAt: new Date("2026-09-01T00:00:00.000Z"),
  updatedAt: new Date("2026-09-10T00:00:00.000Z"),
  save: vi.fn(),
  deleteOne: vi.fn(),
  ...overrides,
});

const createService = () => {
  const uploadService = {
    uploadFile: mockUploadFile,
    deleteFileByPublicId: mockDeleteFileByPublicId,
  };

  const accessService = {
    deleteAllByPetId: mockDeleteAllByPetId,
    existsByUserIdAndPetId: mockExistsByUserIdAndPetId,
  };

  const auditLogService = {};

  const recordService = {
    deleteAllByPetId: mockDeleteRecordsByPetId,
    hasVetAuthoredRecords: mockHasVetAuthoredRecords,
    retainVetAuthoredRecords: mockRetainVetAuthoredRecords,
  };

  const documentService = {
    deleteAllByPetId: mockDeleteDocumentsByPetId,
  };

  const service = new PetService(
    uploadService as never,
    accessService as never,
    auditLogService as never,
    recordService as never,
    documentService as never,
  );

  return {
    service,
    uploadService,
    accessService,
    auditLogService,
    recordService,
    documentService,
  };
};

const setupPetFind = (pets: unknown[], total = pets.length) => {
  const mockLean = vi.fn().mockResolvedValue(pets);
  const mockLimit = vi.fn().mockReturnValue({ lean: mockLean });
  const mockSkip = vi.fn().mockReturnValue({ limit: mockLimit });
  const mockSelect = vi.fn().mockReturnValue({ skip: mockSkip });

  mockPetFind.mockReturnValue({ select: mockSelect });
  mockPetCountDocuments.mockResolvedValue(total);

  return { mockSelect, mockSkip, mockLimit, mockLean };
};

describe("PetService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockHasVetAuthoredRecords.mockResolvedValue(false);

    mockUploadFile.mockResolvedValue({
      secure_url: "https://example.com/uploaded-pet.jpg",
      public_id: "uploaded-pet",
      resource_type: "image",
    });

    mockDeleteAllByPetId.mockResolvedValue(undefined);
    mockDeleteDocumentsByPetId.mockResolvedValue(undefined);
    mockDeleteRecordsByPetId.mockResolvedValue(undefined);
    mockDeleteSharesByPetId.mockResolvedValue({
      acknowledged: true,
      deletedCount: 0,
    });
    mockExistsByUserIdAndPetId.mockResolvedValue(true);

    mockPetCreate.mockResolvedValue(createPet());

    mockWriteAuditLog.mockResolvedValue(undefined);
    mockAuditAction.mockImplementation((action: string) => action);
  });

  describe("create", () => {
    const payload = {
      name: "Mikado",
      userId: ownerId,
      gender: "Male",
      birthdate: new Date("2026-08-12T00:00:00.000Z"),
      species: "Cat",
      breed: "British Shorthair",
      isNeutered: true,
      weight: 4.5,
      biography: "Friendly cat",
    } as any;

    it("should create a pet without uploading a photo", async () => {
      const pet = createPet();
      mockPetCreate.mockResolvedValue(pet);

      const { service } = createService();

      const result = await service.create(payload, owner as any);

      expect(mockUploadFile).not.toHaveBeenCalled();
      expect(mockPetCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          name: payload.name,
          userId: payload.userId,
          gender: payload.gender,
          birthdate: payload.birthdate,
          species: payload.species,
          breed: payload.breed,
          photoUrl: undefined,
          photoPublicId: undefined,
          photoResourceType: undefined,
          isNeutered: payload.isNeutered,
          weight: payload.weight,
          weightUpdatedAt: expect.any(Date),
          biography: payload.biography,
        }),
      );
      expect(result).toBe(pet);
      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "CREATE",
        "Pet",
        pet._id.toString(),
      );
    });

    it("should upload a photo and save its URL", async () => {
      const photo = Buffer.from("image data");
      const pet = createPet();
      mockPetCreate.mockResolvedValue(pet);

      const { service } = createService();

      await service.create({ ...payload, photo } as any, owner as any);

      expect(mockUploadFile).toHaveBeenCalledWith(
        photo,
        "pawketdoc/pet_profiles",
      );
      expect(mockPetCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          photoUrl: "https://example.com/uploaded-pet.jpg",
          photoPublicId: "uploaded-pet",
          photoResourceType: "image",
        }),
      );
    });

    it("should leave weightUpdatedAt undefined when weight is omitted", async () => {
      const { service } = createService();
      const { weight: _weight, ...payloadWithoutWeight } = payload;

      await service.create(payloadWithoutWeight as any, owner as any);

      expect(mockPetCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          weight: undefined,
          weightUpdatedAt: undefined,
        }),
      );
    });

    it("should propagate photo upload errors", async () => {
      mockUploadFile.mockRejectedValue(new Error("Upload failed"));

      const { service } = createService();

      await expect(
        service.create(
          { ...payload, photo: Buffer.from("image data") } as any,
          owner as any,
        ),
      ).rejects.toThrow("Upload failed");

      expect(mockPetCreate).not.toHaveBeenCalled();
    });

    it("should propagate database creation errors", async () => {
      mockPetCreate.mockRejectedValue(new Error("Database failed"));

      const { service } = createService();

      await expect(service.create(payload, owner as any)).rejects.toThrow(
        "Database failed",
      );
    });

    it("should propagate audit log errors after creation", async () => {
      mockWriteAuditLog.mockRejectedValue(new Error("Audit failed"));

      const { service } = createService();

      await expect(service.create(payload, owner as any)).rejects.toThrow(
        "Audit failed",
      );

      expect(mockPetCreate).toHaveBeenCalledOnce();
    });
  });

  describe("update", () => {
    it("should reject an empty update payload", async () => {
      const { service } = createService();

      await expect(
        service.update(petId, {} as any, owner as any),
      ).rejects.toThrow("Nothing to update.");

      expect(mockPetFindOne).not.toHaveBeenCalled();
    });

    it("should reject when the requester ID is missing", async () => {
      const { service } = createService();

      await expect(
        service.update(petId, { name: "Updated" } as any, owner as any),
      ).rejects.toThrow("Requester's user ID is missing.");
    });

    it("should reject when the pet does not exist or is not owned by the requester", async () => {
      mockPetFindOne.mockResolvedValue(null);

      const { service } = createService();

      await expect(
        service.update(
          petId,
          { userId: ownerId, name: "Updated" } as any,
          owner as any,
        ),
      ).rejects.toThrow(
        "Pet document either does not exist or is not owned by the requester.",
      );
    });

    it("should update pet fields and save the document", async () => {
      const pet = createPet();
      pet.save.mockResolvedValue(pet);
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();

      const result = await service.update(
        petId,
        {
          userId: ownerId,
          name: "Mikado Updated",
          biography: "Playful",
        } as any,
        owner as any,
      );

      expect(mockPetFindOne).toHaveBeenCalledWith({
        _id: petId,
        userId: ownerId,
      });
      expect(pet.name).toBe("Mikado Updated");
      expect(pet.biography).toBe("Playful");
      expect(pet.save).toHaveBeenCalledOnce();
      expect(result).toBe(pet);
      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "UPDATE",
        "Pet",
        petId,
      );
    });

    it("should upload a new photo and update photoUrl", async () => {
      const pet = createPet();
      pet.save.mockResolvedValue(pet);
      mockPetFindOne.mockResolvedValue(pet);

      const photo = Buffer.from("new image");
      const { service } = createService();

      await service.update(
        petId,
        { userId: ownerId, photo } as any,
        owner as any,
      );

      expect(mockUploadFile).toHaveBeenCalledWith(
        photo,
        "pawketdoc/pet_profiles",
        undefined,
      );
      expect(pet.photoUrl).toBe("https://example.com/uploaded-pet.jpg");
      expect(pet.photoPublicId).toBe("uploaded-pet");
      expect(pet.photoResourceType).toBe("image");
    });

    it("should pass existing photo metadata when replacing a photo", async () => {
      const pet = createPet({
        photoPublicId: "existing-pet",
        photoResourceType: "image",
      });
      pet.save.mockResolvedValue(pet);
      mockPetFindOne.mockResolvedValue(pet);

      const photo = Buffer.from("replacement image");
      const { service } = createService();

      await service.update(
        petId,
        { userId: ownerId, photo } as any,
        owner as any,
      );

      expect(mockUploadFile).toHaveBeenCalledWith(
        photo,
        "pawketdoc/pet_profiles",
        {
          publicId: "existing-pet",
          resourceType: "image",
        },
      );
    });

    it("should retain the existing photo URL when no new photo is provided", async () => {
      const pet = createPet({
        photoUrl: "https://example.com/existing.jpg",
      });
      pet.save.mockResolvedValue(pet);
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();

      await service.update(
        petId,
        { userId: ownerId, name: "New name" } as any,
        owner as any,
      );

      expect(pet.photoUrl).toBe("https://example.com/existing.jpg");
      expect(mockUploadFile).not.toHaveBeenCalled();
    });

    it("should not allow userId to be updated", async () => {
      const pet = createPet();
      pet.save.mockResolvedValue(pet);
      mockPetFindOne.mockResolvedValue(pet);

      const payload = {
        userId: ownerId,
        name: "Updated",
      } as any;

      const { service } = createService();

      await service.update(petId, payload, owner as any);

      expect(pet.userId.toString()).toBe(ownerId);
      expect(payload).not.toHaveProperty("userId");
    });

    it("should propagate save errors", async () => {
      const pet = createPet();
      pet.save.mockRejectedValue(new Error("Save failed"));
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();

      await expect(
        service.update(
          petId,
          { userId: ownerId, name: "Updated" } as any,
          owner as any,
        ),
      ).rejects.toThrow("Save failed");
    });

    it("should propagate audit errors after saving", async () => {
      const pet = createPet();
      pet.save.mockResolvedValue(pet);
      mockPetFindOne.mockResolvedValue(pet);
      mockWriteAuditLog.mockRejectedValue(new Error("Audit failed"));

      const { service } = createService();

      await expect(
        service.update(
          petId,
          { userId: ownerId, name: "Updated" } as any,
          owner as any,
        ),
      ).rejects.toThrow("Audit failed");

      expect(pet.save).toHaveBeenCalledOnce();
    });
  });

  describe("remove", () => {
    it("should keep vet-written records and anonymize the pet when the owner consents", async () => {
      const pet: any = createPet();
      pet.save = vi.fn();
      mockPetFindOne.mockResolvedValue(pet);
      mockHasVetAuthoredRecords.mockResolvedValueOnce(true);
      mockRetainVetAuthoredRecords.mockResolvedValueOnce(
        "64b7f0c2a1b2c3d4e5f60789",
      );

      const { service } = createService();
      const result = await service.remove(petId, ownerId, owner as any, true);

      expect(mockRetainVetAuthoredRecords).toHaveBeenCalledWith(petId);
      expect(pet.save).toHaveBeenCalledOnce();
      expect(pet.name).toBe("Deleted pet");
      expect(pet.deleteOne).not.toHaveBeenCalled();
      expect(mockDeleteRecordsByPetId).not.toHaveBeenCalled();
      expect(result.acknowledgement.deletedCount).toBe(1);
    });

    it("should refuse to remove a pet that has veterinarian-authored records", async () => {
      const pet = createPet();
      mockPetFindOne.mockResolvedValue(pet);
      mockHasVetAuthoredRecords.mockResolvedValueOnce(true);

      const { service } = createService();

      await expect(
        service.remove(petId, ownerId, owner as any),
      ).rejects.toMatchObject({ status: 409 });
      expect(pet.deleteOne).not.toHaveBeenCalled();
      expect(mockDeleteRecordsByPetId).not.toHaveBeenCalled();
    });

    it("should remove a pet and its related access entries, documents, shares, and records", async () => {
      const pet = createPet();
      const acknowledgement = { acknowledged: true, deletedCount: 1 };
      pet.deleteOne.mockResolvedValue(acknowledgement);
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();

      const result = await service.remove(petId, ownerId, owner as any);

      expect(mockPetFindOne).toHaveBeenCalledWith({
        _id: petId,
        userId: ownerId,
      });
      expect(pet.deleteOne).toHaveBeenCalledOnce();
      expect(mockDeleteDocumentsByPetId).toHaveBeenCalledWith(petId);
      expect(mockDeleteAllByPetId).toHaveBeenCalledWith(petId);
      expect(mockDeleteSharesByPetId).toHaveBeenCalledWith({ petId });
      expect(mockDeleteRecordsByPetId).toHaveBeenCalledWith(petId);
      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "DELETE",
        "Pet",
        petId,
      );
      expect(result).toEqual({ acknowledgement, petForRemoval: pet });
    });

    it("should not write an audit log when no pet was deleted", async () => {
      const pet = createPet();
      pet.deleteOne.mockResolvedValue({
        acknowledged: true,
        deletedCount: 0,
      });
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      try {
        await service.remove(petId, ownerId, owner as any);

        expect(warnSpy).toHaveBeenCalledWith(
          "Unexpected result: Acknowledgement received, but did not remove anything.",
        );
        expect(mockWriteAuditLog).not.toHaveBeenCalled();
      } finally {
        warnSpy.mockRestore();
      }
    });

    it("should warn when deletion is not acknowledged", async () => {
      const pet = createPet();
      pet.deleteOne.mockResolvedValue({
        acknowledged: false,
        deletedCount: 0,
      });
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      try {
        await service.remove(petId, ownerId, owner as any);

        expect(warnSpy).toHaveBeenCalledWith("Deletion not acknowledged.");
        expect(mockWriteAuditLog).not.toHaveBeenCalled();
      } finally {
        warnSpy.mockRestore();
      }
    });

    it("should throw when more than one pet is reported deleted", async () => {
      const pet = createPet();
      pet.deleteOne.mockResolvedValue({
        acknowledged: true,
        deletedCount: 2,
      });
      mockPetFindOne.mockResolvedValue(pet);

      const { service } = createService();

      await expect(
        service.remove(petId, ownerId, owner as any),
      ).rejects.toThrow(
        "Unexpected error: Deleted pets count exceeded 1. Contact the developers immediately about this error.",
      );
    });

    it("should reject when the pet is not owned by the requester", async () => {
      mockPetFindOne.mockResolvedValue(null);

      const { service } = createService();

      await expect(
        service.remove(petId, otherOwnerId, owner as any),
      ).rejects.toThrow(
        "Pet document either does not exist or is not owned by the requester.",
      );

      expect(mockDeleteDocumentsByPetId).not.toHaveBeenCalled();
      expect(mockDeleteAllByPetId).not.toHaveBeenCalled();
      expect(mockDeleteSharesByPetId).not.toHaveBeenCalled();
      expect(mockDeleteRecordsByPetId).not.toHaveBeenCalled();
    });

    it("should propagate errors from related-data cleanup", async () => {
      const pet = createPet();
      pet.deleteOne.mockResolvedValue({
        acknowledged: true,
        deletedCount: 1,
      });
      mockPetFindOne.mockResolvedValue(pet);
      mockDeleteAllByPetId.mockRejectedValue(
        new Error("Access cleanup failed"),
      );

      const { service } = createService();

      await expect(
        service.remove(petId, ownerId, owner as any),
      ).rejects.toThrow("Access cleanup failed");

      expect(mockDeleteSharesByPetId).not.toHaveBeenCalled();
      expect(mockDeleteRecordsByPetId).not.toHaveBeenCalled();
      expect(mockWriteAuditLog).not.toHaveBeenCalled();
    });

    it("should attempt to delete the pet photo when photo metadata exists", async () => {
      const pet = createPet({
        photoPublicId: "pet-public-id",
        photoResourceType: "image",
      });
      pet.deleteOne.mockResolvedValue({
        acknowledged: true,
        deletedCount: 1,
      });
      mockPetFindOne.mockResolvedValue(pet);

      const { service, uploadService } = createService();
      uploadService.deleteFileByPublicId = vi.fn().mockResolvedValue(undefined);

      await service.remove(petId, ownerId, owner as any);

      expect(uploadService.deleteFileByPublicId).toHaveBeenCalledWith(
        "pet-public-id",
        "image",
      );
    });

    it("should continue removing the pet if photo deletion fails", async () => {
      const pet = createPet({ photoPublicId: "pet-public-id" });
      pet.deleteOne.mockResolvedValue({
        acknowledged: true,
        deletedCount: 1,
      });
      mockPetFindOne.mockResolvedValue(pet);

      const { service, uploadService } = createService();
      uploadService.deleteFileByPublicId = vi
        .fn()
        .mockRejectedValue(new Error("Cloudinary failed"));

      const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

      try {
        await expect(
          service.remove(petId, ownerId, owner as any),
        ).resolves.toMatchObject({
          acknowledgement: { acknowledged: true, deletedCount: 1 },
        });

        expect(pet.deleteOne).toHaveBeenCalledOnce();
        expect(errorSpy).toHaveBeenCalledWith(
          "Failed to delete pet photo file",
          expect.any(Error),
        );
      } finally {
        errorSpy.mockRestore();
      }
    });
  });

  describe("search", () => {
    it.each([
      ["full", ""],
      ["names", "userId name"],
      ["profile", "userId name gender photoUrl"],
    ] as const)(
      "should apply the %s field selection",
      async (verbosity, fields) => {
        setupPetFind([], 0);

        const { service } = createService();

        await service.search({}, 3, 1, verbosity);

        expect(mockPetFind).toHaveBeenCalledWith({});
        expect(mockPetFind.mock.results[0]!.value.select).toHaveBeenCalledWith(
          fields,
        );
      },
    );

    it("should return pets and pagination metadata", async () => {
      const pets = [createPet(), createPet({ name: "Luna" })];
      setupPetFind(pets, 8);

      const { service } = createService();

      const result = await service.search({ species: "Cat" } as any, 3, 2);

      expect(result).toEqual({
        pets,
        pagination: {
          total: 8,
          page: 2,
          pages: 3,
        },
      });
    });

    it("should apply skip and limit based on the requested page", async () => {
      const { mockSkip, mockLimit } = setupPetFind([], 0);
      const { service } = createService();

      await service.search({}, 5, 3);

      expect(mockSkip).toHaveBeenCalledWith(10);
      expect(mockLimit).toHaveBeenCalledWith(5);
    });

    it("should return zero pages when no pets match", async () => {
      setupPetFind([], 0);

      const { service } = createService();

      const result = await service.search({ name: "Missing" } as any);

      expect(result.pagination).toEqual({
        total: 0,
        page: 1,
        pages: 0,
      });
    });

    it("should propagate query errors", async () => {
      mockPetFind.mockReturnValue({
        select: vi.fn().mockReturnValue({
          skip: vi.fn().mockReturnValue({
            limit: vi.fn().mockReturnValue({
              lean: vi.fn().mockRejectedValue(new Error("Search failed")),
            }),
          }),
        }),
      });
      mockPetCountDocuments.mockResolvedValue(0);

      const { service } = createService();

      await expect(service.search({})).rejects.toThrow("Search failed");
    });
  });

  describe("findById", () => {
    it("should return the pet when found", async () => {
      const pet = createPet();
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(pet),
      });

      const { service } = createService();

      await expect(service.findById(petId)).resolves.toBe(pet);
      expect(mockPetFindById).toHaveBeenCalledWith(petId);
    });

    it("should return null when no pet is found", async () => {
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(null),
      });

      const { service } = createService();

      await expect(service.findById(petId)).resolves.toBeNull();
    });
  });

  describe("findAllByUserId", () => {
    it("should return all pets belonging to a user", async () => {
      const pets = [createPet()];
      mockPetFind.mockReturnValue({
        lean: vi.fn().mockResolvedValue(pets),
      });

      const { service } = createService();

      await expect(service.findAllByUserId(ownerId)).resolves.toBe(pets);
      expect(mockPetFind).toHaveBeenCalledWith({ userId: ownerId });
    });

    it("should return an empty array when the user has no pets", async () => {
      mockPetFind.mockReturnValue({
        lean: vi.fn().mockResolvedValue([]),
      });

      const { service } = createService();

      await expect(service.findAllByUserId(ownerId)).resolves.toEqual([]);
    });
  });

  describe("findByIdAccessibleBy", () => {
    it("should return a pet when the owner owns it", async () => {
      const pet = createPet();
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(pet),
      });

      const { service } = createService();

      await expect(service.findByIdAccessibleBy(petId, owner)).resolves.toBe(
        pet,
      );
    });

    it("should throw when the pet does not exist", async () => {
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(null),
      });

      const { service } = createService();

      await expect(service.findByIdAccessibleBy(petId, owner)).rejects.toThrow(
        "Pet not found.",
      );
    });

    it("should reject an owner who does not own the pet", async () => {
      const pet = createPet({ userId: new Types.ObjectId(otherOwnerId) });
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(pet),
      });

      const { service } = createService();

      await expect(service.findByIdAccessibleBy(petId, owner)).rejects.toThrow(
        "Pet not owned by the user.",
      );
    });

    it("should allow a veterinarian with access", async () => {
      const pet = createPet();
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(pet),
      });
      mockExistsByUserIdAndPetId.mockResolvedValue(true);

      const { service } = createService();

      await expect(service.findByIdAccessibleBy(petId, vet)).resolves.toBe(pet);
      expect(mockExistsByUserIdAndPetId).toHaveBeenCalledWith(vetId, petId);
    });

    it("should reject a veterinarian without access", async () => {
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(createPet()),
      });
      mockExistsByUserIdAndPetId.mockResolvedValue(false);

      const { service } = createService();

      await expect(service.findByIdAccessibleBy(petId, vet)).rejects.toThrow(
        "User does not have access to this pet.",
      );
    });

    it("should return the pet for roles that do not have additional ownership checks", async () => {
      const pet = createPet();
      mockPetFindById.mockReturnValue({
        lean: vi.fn().mockResolvedValue(pet),
      });

      const { service } = createService();

      await expect(service.findByIdAccessibleBy(petId, admin)).resolves.toBe(
        pet,
      );
      expect(mockExistsByUserIdAndPetId).not.toHaveBeenCalled();
    });
  });

  describe("countByOwnerId", () => {
    it("should return the number of pets owned by the user", async () => {
      mockPetCountDocuments.mockResolvedValue(4);

      const { service } = createService();

      await expect(service.countByOwnerId(ownerId)).resolves.toBe(4);
      expect(mockPetCountDocuments).toHaveBeenCalledWith({
        userId: ownerId,
      });
    });
  });

  describe("findSharedByUserId", () => {
    const setupAccessFind = (accessList: unknown[], total: number) => {
      const mockLean = vi.fn().mockResolvedValue(accessList);
      const mockLimit = vi.fn().mockReturnValue({ lean: mockLean });
      const mockSkip = vi.fn().mockReturnValue({ limit: mockLimit });

      const mockPopulatePet = vi.fn().mockReturnValue({
        skip: mockSkip,
      });

      const mockSelect = vi.fn().mockReturnValue({
        populate: mockPopulatePet,
      });

      mockAccessFind.mockReturnValue({ select: mockSelect });
      mockAccessCountDocuments.mockResolvedValue(total);

      return {
        mockSelect,
        mockPopulatePet,
        mockSkip,
        mockLimit,
        mockLean,
      };
    };

    it("should return active shared pets and pagination metadata", async () => {
      const accessList = [{ petId: createPet() }];
      setupAccessFind(accessList, 7);

      const { service } = createService();

      const result = await service.findSharedByUserId(vetId, 3, 2);

      expect(mockAccessFind).toHaveBeenCalledWith({
        userId: vetId,
        status: "active",
      });
      expect(mockAccessCountDocuments).toHaveBeenCalledWith({
        userId: vetId,
        status: "active",
      });
      expect(result).toEqual({
        results: accessList,
        pagination: {
          total: 7,
          page: 2,
          pages: 3,
        },
      });
    });

    it("should populate only the pet fields required for shared-pet display", async () => {
      const { mockSelect, mockPopulatePet } = setupAccessFind([], 0);

      const { service } = createService();

      await service.findSharedByUserId(vetId);

      expect(mockSelect).toHaveBeenCalledWith("petId");
      expect(mockPopulatePet).toHaveBeenCalledWith({
        path: "petId",
        select: "name species breed photoUrl",
      });
    });

    it("should apply pagination defaults", async () => {
      const { mockSkip, mockLimit } = setupAccessFind([], 0);

      const { service } = createService();

      await service.findSharedByUserId(vetId);

      expect(mockSkip).toHaveBeenCalledWith(0);
      expect(mockLimit).toHaveBeenCalledWith(3);
    });

    it("should return zero pages when there are no shared pets", async () => {
      setupAccessFind([], 0);

      const { service } = createService();

      const result = await service.findSharedByUserId(vetId);

      expect(result.pagination).toEqual({
        total: 0,
        page: 1,
        pages: 0,
      });
    });
  });
});
