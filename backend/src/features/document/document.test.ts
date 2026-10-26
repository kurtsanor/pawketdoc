import { beforeEach, describe, expect, it, vi } from "vitest";
import { Types } from "mongoose";
import type { Roles } from "../user/user.types.js";

const {
  mockUploadFile,
  mockDeleteFileByPublicId,
  mockCreatePrivateDownloadUrl,
  mockPetFindById,
  mockDocumentCreate,
  mockDocumentFind,
  mockDocumentFindById,
  mockDocumentDeleteOne,
  mockHasVetAccess,
  mockWriteAuditLog,
  mockAuditAction,
} = vi.hoisted(() => ({
  mockUploadFile: vi.fn(),
  mockDeleteFileByPublicId: vi.fn(),
  mockCreatePrivateDownloadUrl: vi.fn(),
  mockPetFindById: vi.fn(),
  mockDocumentCreate: vi.fn(),
  mockDocumentFind: vi.fn(),
  mockDocumentFindById: vi.fn(),
  mockDocumentDeleteOne: vi.fn(),
  mockHasVetAccess: vi.fn(),
  mockWriteAuditLog: vi.fn(),
  mockAuditAction: vi.fn((action: string) => action),
}));

vi.mock("tsyringe", () => ({
  inject: () => () => undefined,
  injectable: () => (target: unknown) => target,
}));

vi.mock("../pet/pet.model.js", () => ({
  PetModel: {
    findById: mockPetFindById,
  },
}));

vi.mock("./document.model.js", () => ({
  PetDocumentModel: {
    create: mockDocumentCreate,
    find: mockDocumentFind,
    findById: mockDocumentFindById,
  },
}));

vi.mock("../../lib/upload.service.js", () => ({
  UploadService: class UploadService {},
}));

vi.mock("../audit-log/audit-log.service.js", () => ({
  AuditLogService: class AuditLogService {},
}));

vi.mock("../sharing/sharing.policy.js", () => ({
  hasVetAccess: mockHasVetAccess,
}));

vi.mock("../audit-log/audit-log.helper.js", () => ({
  writeAuditLog: mockWriteAuditLog,
  auditAction: mockAuditAction,
}));

import { DocumentService } from "./document.service.js";

type TestUser = {
  userId: string;
  role: Roles;
};

const validPetId = new Types.ObjectId().toString();
const validDocumentId = new Types.ObjectId().toString();
const ownerId = new Types.ObjectId().toString();
const vetId = new Types.ObjectId().toString();

const owner: TestUser = {
  userId: ownerId,
  role: "OWNER",
};

const vet: TestUser = {
  userId: vetId,
  role: "VETERINARIAN",
};

const admin: TestUser = {
  userId: new Types.ObjectId().toString(),
  role: "ADMIN",
};

const createPet = (userId = ownerId) => ({
  _id: new Types.ObjectId(validPetId),
  userId: new Types.ObjectId(userId),
});

const createDocument = (overrides: Record<string, unknown> = {}) => ({
  _id: new Types.ObjectId(validDocumentId),
  petId: new Types.ObjectId(validPetId),
  userId: new Types.ObjectId(ownerId),
  publicId: "pawketdoc/pet_documents/test-file",
  fileName: "vaccination-card.pdf",
  mimeType: "application/pdf",
  resourceType: "raw",
  format: "pdf",
  deleteOne: mockDocumentDeleteOne,
  ...overrides,
});

const createFile = (
  overrides: Partial<Express.Multer.File> = {},
): Express.Multer.File =>
  ({
    buffer: Buffer.from("test file"),
    originalname: "vaccination-card.pdf",
    mimetype: "application/pdf",
    ...overrides,
  }) as Express.Multer.File;

const createService = () => {
  const uploadService = {
    uploadFile: mockUploadFile,
    deleteFileByPublicId: mockDeleteFileByPublicId,
    createPrivateDownloadUrl: mockCreatePrivateDownloadUrl,
  };

  const auditLogService = {};

  return {
    service: new DocumentService(
      uploadService as never,
      auditLogService as never,
    ),
    uploadService,
    auditLogService,
  };
};

describe("DocumentService", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockPetFindById.mockReturnValue({
      select: vi.fn().mockReturnValue({
        lean: vi.fn().mockResolvedValue({
          userId: new Types.ObjectId(ownerId),
        }),
      }),
    });

    mockUploadFile.mockResolvedValue({
      resource_type: "raw",
      public_id: "pawketdoc/pet_documents/test-file",
      format: "pdf",
    });

    mockDeleteFileByPublicId.mockResolvedValue(undefined);
    mockCreatePrivateDownloadUrl.mockReturnValue(
      "https://example.com/temporary-download",
    );

    mockDocumentCreate.mockResolvedValue(createDocument());

    mockDocumentFind.mockReturnValue({
      sort: vi.fn().mockReturnValue({
        populate: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue([createDocument()]),
        }),
      }),
    });

    mockDocumentFindById.mockResolvedValue(createDocument());
    mockDocumentDeleteOne.mockResolvedValue(undefined);
    mockHasVetAccess.mockResolvedValue(true);
    mockWriteAuditLog.mockResolvedValue(undefined);
    mockAuditAction.mockImplementation((action: string) => action);
  });

  describe("upload", () => {
    it("should reject when no file is provided", async () => {
      const { service } = createService();

      await expect(
        service.upload(validPetId, undefined, owner),
      ).rejects.toMatchObject({
        status: 400,
        message: "No file was provided",
      });

      expect(mockUploadFile).not.toHaveBeenCalled();
    });

    it("should reject an invalid pet ID", async () => {
      const { service } = createService();

      await expect(
        service.upload("invalid-id", createFile(), owner),
      ).rejects.toMatchObject({
        status: 400,
        message: "Invalid pet ID",
      });

      expect(mockPetFindById).not.toHaveBeenCalled();
      expect(mockUploadFile).not.toHaveBeenCalled();
    });

    it("should reject when the pet does not exist", async () => {
      mockPetFindById.mockReturnValue({
        select: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue(null),
        }),
      });

      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), owner),
      ).rejects.toMatchObject({
        status: 404,
        message: "Pet not found",
      });

      expect(mockUploadFile).not.toHaveBeenCalled();
    });

    it("should reject when an owner does not own the pet", async () => {
      mockPetFindById.mockReturnValue({
        select: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue({
            userId: new Types.ObjectId(),
          }),
        }),
      });

      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), owner),
      ).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });

      expect(mockUploadFile).not.toHaveBeenCalled();
    });

    it("should reject when a veterinarian has no access to the pet", async () => {
      mockHasVetAccess.mockResolvedValue(false);

      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), vet),
      ).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });

      expect(mockUploadFile).not.toHaveBeenCalled();
    });

    it("should upload and save a document, then write an audit log", async () => {
      const file = createFile();
      const savedDocument = createDocument();
      mockDocumentCreate.mockResolvedValue(savedDocument);

      const { service } = createService();

      const result = await service.upload(validPetId, file, owner);

      expect(mockUploadFile).toHaveBeenCalledWith(
        file.buffer,
        "pawketdoc/pet_documents",
      );

      expect(mockDocumentCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          petId: expect.any(Types.ObjectId),
          userId: expect.any(Types.ObjectId),
          publicId: "pawketdoc/pet_documents/test-file",
          fileName: file.originalname,
          mimeType: file.mimetype,
          resourceType: "raw",
          format: "pdf",
        }),
      );

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "CREATE",
        "Document",
        savedDocument._id.toString(),
      );

      expect(result).toBe(savedDocument);
      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
    });

    it("should reject an unsupported Cloudinary resource type", async () => {
      mockUploadFile.mockResolvedValue({
        resource_type: "unsupported",
        public_id: "pawketdoc/pet_documents/test-file",
        format: "pdf",
      });

      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), owner),
      ).rejects.toThrow("Cloudinary returned an unsupported resource type");

      expect(mockDocumentCreate).not.toHaveBeenCalled();
      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
    });

    it("should delete the uploaded file if saving the document fails", async () => {
      const saveError = new Error("Database save failed");
      mockDocumentCreate.mockRejectedValue(saveError);

      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), owner),
      ).rejects.toThrow("Database save failed");

      expect(mockDeleteFileByPublicId).toHaveBeenCalledWith(
        "pawketdoc/pet_documents/test-file",
        "raw",
      );
    });

    it("should delete the uploaded file if audit logging fails", async () => {
      mockWriteAuditLog.mockRejectedValue(new Error("Audit log failed"));

      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), owner),
      ).rejects.toThrow("Audit log failed");

      expect(mockDeleteFileByPublicId).toHaveBeenCalledWith(
        "pawketdoc/pet_documents/test-file",
        "raw",
      );
    });

    it("should allow an administrator to upload a document when the pet exists", async () => {
      const { service } = createService();

      await expect(
        service.upload(validPetId, createFile(), admin),
      ).resolves.toBeDefined();

      expect(mockUploadFile).toHaveBeenCalledOnce();
    });
  });

  describe("findByPet", () => {
    it("should return pet documents sorted by creation date with uploader details", async () => {
      const documents = [createDocument()];
      const mockLean = vi.fn().mockResolvedValue(documents);
      const mockPopulate = vi.fn().mockReturnValue({ lean: mockLean });
      const mockSort = vi.fn().mockReturnValue({ populate: mockPopulate });
      mockDocumentFind.mockReturnValue({ sort: mockSort });

      const { service } = createService();

      const result = await service.findByPet(validPetId, owner);

      expect(mockDocumentFind).toHaveBeenCalledWith({ petId: validPetId });
      expect(mockSort).toHaveBeenCalledWith({ createdAt: -1 });
      expect(mockPopulate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName role",
      );
      expect(result).toBe(documents);
    });

    it("should reject when the user cannot access the pet", async () => {
      mockPetFindById.mockReturnValue({
        select: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue({
            userId: new Types.ObjectId(),
          }),
        }),
      });

      const { service } = createService();

      await expect(service.findByPet(validPetId, owner)).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });

      expect(mockDocumentFind).not.toHaveBeenCalled();
    });
  });

  describe("findAllByPetForSharing", () => {
    it("should return all documents for a pet sorted by creation date", async () => {
      const documents = [createDocument()];
      const mockLean = vi.fn().mockResolvedValue(documents);
      const mockPopulate = vi.fn().mockReturnValue({ lean: mockLean });
      const mockSort = vi.fn().mockReturnValue({
        populate: mockPopulate,
      });
      const mockSelect = vi.fn().mockReturnValue({
        sort: mockSort,
      });

      mockDocumentFind.mockReturnValue({
        select: mockSelect,
      });

      const { service } = createService();

      const result = await service.findAllByPetForSharing(validPetId);

      expect(mockDocumentFind).toHaveBeenCalledWith({ petId: validPetId });
      expect(mockSelect).toHaveBeenCalledWith(
        "petId userId fileName mimeType createdAt",
      );
      expect(mockSort).toHaveBeenCalledWith({ createdAt: -1 });
      expect(mockPopulate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName role",
      );
      expect(mockLean).toHaveBeenCalledOnce();
      expect(result).toBe(documents);
    });
  });

  describe("getDownloadUrl", () => {
    it("should return document details and a temporary download URL", async () => {
      const document = createDocument();
      mockDocumentFindById.mockResolvedValue(document);

      const { service } = createService();

      const result = await service.getDownloadUrl(validDocumentId, owner);

      expect(result).toEqual({
        fileName: "vaccination-card.pdf",
        mimeType: "application/pdf",
        url: "https://example.com/temporary-download",
        expiresIn: 300,
      });

      expect(mockCreatePrivateDownloadUrl).toHaveBeenCalledWith(
        document.publicId,
        document.format,
        document.resourceType,
      );
    });

    it("should reject an invalid document ID", async () => {
      const { service } = createService();

      await expect(
        service.getDownloadUrl("invalid-id", owner),
      ).rejects.toMatchObject({
        status: 400,
        message: "Invalid document ID",
      });

      expect(mockDocumentFindById).not.toHaveBeenCalled();
    });

    it("should reject when the document does not exist", async () => {
      mockDocumentFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(
        service.getDownloadUrl(validDocumentId, owner),
      ).rejects.toMatchObject({
        status: 404,
        message: "Document not found",
      });

      expect(mockCreatePrivateDownloadUrl).not.toHaveBeenCalled();
    });

    it("should reject when the user cannot access the document's pet", async () => {
      mockPetFindById.mockReturnValue({
        select: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue({
            userId: new Types.ObjectId(),
          }),
        }),
      });

      const { service } = createService();

      await expect(
        service.getDownloadUrl(validDocumentId, owner),
      ).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });

      expect(mockCreatePrivateDownloadUrl).not.toHaveBeenCalled();
    });
  });

  describe("findById", () => {
    it("should return the document matching its ID", async () => {
      const document = createDocument();
      mockDocumentFindById.mockResolvedValue(document);

      const { service } = createService();

      const result = await service.findById(validDocumentId);

      expect(mockDocumentFindById).toHaveBeenCalledWith(validDocumentId);
      expect(result).toBe(document);
    });

    it("should return null when no document is found", async () => {
      mockDocumentFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(service.findById(validDocumentId)).resolves.toBeNull();
    });
  });

  describe("remove", () => {
    it("should delete the stored file, remove the document, and write an audit log", async () => {
      const document = createDocument({ userId: new Types.ObjectId(ownerId) });
      mockDocumentFindById.mockResolvedValue(document);

      const { service } = createService();

      await service.remove(validDocumentId, owner);

      expect(mockDeleteFileByPublicId).toHaveBeenCalledWith(
        document.publicId,
        document.resourceType,
      );
      expect(mockDocumentDeleteOne).toHaveBeenCalledOnce();
      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        owner,
        "DELETE",
        "Document",
        validDocumentId,
      );
    });

    it("should reject an invalid document ID", async () => {
      const { service } = createService();

      await expect(service.remove("invalid-id", owner)).rejects.toMatchObject({
        status: 400,
        message: "Invalid document ID",
      });

      expect(mockDocumentFindById).not.toHaveBeenCalled();
    });

    it("should reject when the document does not exist", async () => {
      mockDocumentFindById.mockResolvedValue(null);

      const { service } = createService();

      await expect(
        service.remove(validDocumentId, owner),
      ).rejects.toMatchObject({
        status: 404,
        message: "Document not found",
      });

      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
    });

    it("should reject when the user cannot access the pet", async () => {
      mockPetFindById.mockReturnValue({
        select: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue({
            userId: new Types.ObjectId(),
          }),
        }),
      });

      const { service } = createService();

      await expect(
        service.remove(validDocumentId, owner),
      ).rejects.toMatchObject({
        status: 403,
        message: "You do not have access to this pet",
      });

      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
      expect(mockDocumentDeleteOne).not.toHaveBeenCalled();
    });

    it("should reject when the user is not the document uploader", async () => {
      const document = createDocument({
        userId: new Types.ObjectId(vetId),
      });
      mockDocumentFindById.mockResolvedValue(document);

      const { service } = createService();

      await expect(
        service.remove(validDocumentId, owner),
      ).rejects.toMatchObject({
        status: 403,
        message: "Only the document uploader can delete this document",
      });

      expect(mockDeleteFileByPublicId).not.toHaveBeenCalled();
      expect(mockDocumentDeleteOne).not.toHaveBeenCalled();
    });

    it("should not remove the document if deleting the stored file fails", async () => {
      mockDeleteFileByPublicId.mockRejectedValue(
        new Error("Cloudinary deletion failed"),
      );

      const { service } = createService();

      await expect(service.remove(validDocumentId, owner)).rejects.toThrow(
        "Cloudinary deletion failed",
      );

      expect(mockDocumentDeleteOne).not.toHaveBeenCalled();
      expect(mockWriteAuditLog).not.toHaveBeenCalled();
    });

    it("should propagate audit logging errors after removal", async () => {
      mockWriteAuditLog.mockRejectedValue(new Error("Audit log failed"));

      const { service } = createService();

      await expect(service.remove(validDocumentId, owner)).rejects.toThrow(
        "Audit log failed",
      );

      expect(mockDeleteFileByPublicId).toHaveBeenCalledOnce();
      expect(mockDocumentDeleteOne).toHaveBeenCalledOnce();
    });
  });
});
