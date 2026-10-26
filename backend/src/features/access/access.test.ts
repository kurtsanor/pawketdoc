import { beforeEach, describe, expect, it, vi } from "vitest";
import { AccessService } from "./access.service.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";

const mocks = vi.hoisted(() => ({
  petFindById: vi.fn(),
  vetExists: vi.fn(),
  vetFindById: vi.fn(),
  accessFindOneAndUpdate: vi.fn(),
  accessFind: vi.fn(),
  accessFindOne: vi.fn(),
  accessDeleteMany: vi.fn(),
  writeAuditLog: vi.fn(),
}));

// Mock PetModel
vi.mock("../pet/pet.model.js", () => ({
  PetModel: {
    findById: mocks.petFindById,
  },
}));

// Mock VetModel
vi.mock("../user/user.model.js", () => ({
  VetModel: {
    exists: mocks.vetExists,
    findById: mocks.vetFindById,
  },
}));

// Mock AccessModel
vi.mock("./access.model.js", () => ({
  AccessModel: {
    findOneAndUpdate: mocks.accessFindOneAndUpdate,
    find: mocks.accessFind,
    findOne: mocks.accessFindOne,
    deleteMany: mocks.accessDeleteMany,
  },
}));

// Mock audit logging helpers
vi.mock("../audit-log/audit-log.helper.js", () => ({
  auditAction: vi.fn((action: string) => action),
  writeAuditLog: mocks.writeAuditLog,
}));

describe("AccessService", () => {
  let service: AccessService;

  const petId = "pet123";
  const ownerId = "owner123";
  const vetId = "vet123";

  const actor = {
    userId: ownerId,
    role: "OWNER",
  } as any;

  beforeEach(() => {
    vi.clearAllMocks();

    service = new AccessService({} as AuditLogService);
  });

  // ==========================================
  // GRANT ACCESS
  // ==========================================

  describe("grant()", () => {
    it("should grant access to a verified and enabled veterinarian", async () => {
      const pet = {
        _id: petId,
        userId: { toString: () => ownerId },
      };

      const recipient = {
        firstName: "Test",
        lastName: "Veterinarian",
        email: "vet@example.com",
        clinicName: "Test Clinic",
      };

      const access = {
        _id: "access123",
        petId,
        userId: vetId,
        status: "active",
      };

      mocks.petFindById.mockResolvedValue(pet);
      mocks.vetExists.mockResolvedValue({ _id: vetId });

      mocks.vetFindById.mockReturnValue({
        select: vi.fn().mockReturnValue({
          lean: vi.fn().mockResolvedValue(recipient),
        }),
      });

      mocks.accessFindOneAndUpdate.mockResolvedValue(access);

      const result = await service.grant(
        {
          petId,
          requesterId: ownerId,
          toGrantUserId: vetId,
        } as any,
        actor,
      );

      expect(result).toEqual(access);

      expect(mocks.vetExists).toHaveBeenCalledWith({
        _id: vetId,
        isVerified: true,
        enabled: true,
      });

      expect(mocks.vetFindById).toHaveBeenCalledWith(vetId);

      expect(mocks.accessFindOneAndUpdate).toHaveBeenCalledWith(
        {
          petId,
          userId: vetId,
        },
        {
          $set: {
            status: "active",
          },
          $unset: {
            revokedAt: 1,
          },
        },
        {
          upsert: true,
          new: true,
          runValidators: true,
        },
      );

      expect(mocks.writeAuditLog).toHaveBeenCalled();
    });

    it("should throw an error if the pet does not exist", async () => {
      mocks.petFindById.mockResolvedValue(null);

      await expect(
        service.grant(
          {
            petId,
            requesterId: ownerId,
            toGrantUserId: vetId,
          } as any,
          actor,
        ),
      ).rejects.toThrow("Pet not found");

      expect(mocks.vetExists).not.toHaveBeenCalled();
      expect(mocks.accessFindOneAndUpdate).not.toHaveBeenCalled();
    });

    it("should throw an error if the requester is not the pet owner", async () => {
      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => "anotherOwner",
        },
      });

      await expect(
        service.grant(
          {
            petId,
            requesterId: ownerId,
            toGrantUserId: vetId,
          } as any,
          actor,
        ),
      ).rejects.toThrow("User is not the owner of the pet");

      expect(mocks.vetExists).not.toHaveBeenCalled();
      expect(mocks.accessFindOneAndUpdate).not.toHaveBeenCalled();
    });

    it("should reject an unverified or disabled veterinarian", async () => {
      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.vetExists.mockResolvedValue(null);

      await expect(
        service.grant(
          {
            petId,
            requesterId: ownerId,
            toGrantUserId: vetId,
          } as any,
          actor,
        ),
      ).rejects.toThrow("Select an enabled, verified veterinarian");

      expect(mocks.vetFindById).not.toHaveBeenCalled();
      expect(mocks.accessFindOneAndUpdate).not.toHaveBeenCalled();
    });
  });

  // ==========================================
  // REVOKE ACCESS
  // ==========================================

  describe("revoke()", () => {
    it("should revoke access and write an audit log", async () => {
      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => ownerId,
        },
      });

      const revokedAt = new Date();

      mocks.accessFindOneAndUpdate.mockResolvedValue({
        _id: "access123",
        status: "revoked",
        revokedAt,
      });

      await expect(
        service.revoke(
          {
            petId,
            requesterId: ownerId,
            toRevokeUserId: vetId,
          } as any,
          actor,
        ),
      ).resolves.toBeUndefined();

      expect(mocks.accessFindOneAndUpdate).toHaveBeenCalledWith(
        {
          userId: vetId,
          petId,
          status: "active",
        },
        {
          $set: {
            status: "revoked",
            revokedAt: expect.any(Date),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      );

      expect(mocks.writeAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        actor,
        "REVOKE_ACCESS",
        "Access",
        "access123",
        {
          petId,
          userId: vetId,
          revokedBy: {
            userId: actor.userId,
            role: actor.role,
          },
        },
      );
    });

    it("should throw an error if the pet does not exist", async () => {
      mocks.petFindById.mockResolvedValue(null);

      await expect(
        service.revoke(
          {
            petId,
            requesterId: ownerId,
            toRevokeUserId: vetId,
          } as any,
          actor,
        ),
      ).rejects.toThrow("Pet not found");

      expect(mocks.accessFindOneAndUpdate).not.toHaveBeenCalled();
      expect(mocks.writeAuditLog).not.toHaveBeenCalled();
    });

    it("should reject revocation by a non-owner", async () => {
      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => "anotherOwner",
        },
      });

      await expect(
        service.revoke(
          {
            petId,
            requesterId: ownerId,
            toRevokeUserId: vetId,
          } as any,
          actor,
        ),
      ).rejects.toThrow("User is not the owner of the pet");

      expect(mocks.accessFindOneAndUpdate).not.toHaveBeenCalled();
      expect(mocks.writeAuditLog).not.toHaveBeenCalled();
    });

    it("should throw a 404 error if no active access record exists", async () => {
      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.accessFindOneAndUpdate.mockResolvedValue(null);

      await expect(
        service.revoke(
          {
            petId,
            requesterId: ownerId,
            toRevokeUserId: vetId,
          } as any,
          actor,
        ),
      ).rejects.toMatchObject({
        message: "Active access grant not found",
        status: 404,
      });

      expect(mocks.accessFindOneAndUpdate).toHaveBeenCalledWith(
        {
          userId: vetId,
          petId,
          status: "active",
        },
        {
          $set: {
            status: "revoked",
            revokedAt: expect.any(Date),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      );

      expect(mocks.writeAuditLog).not.toHaveBeenCalled();
    });
  });

  // ==========================================
  // FIND ALL ACTIVE ACCESS RECORDS
  // ==========================================

  describe("findAllWithAccess()", () => {
    it("should return active access records for the pet owner", async () => {
      const records = [
        {
          _id: "access123",
          petId,
          userId: vetId,
          status: "active",
        },
      ];

      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => ownerId,
        },
      });

      const lean = vi.fn().mockResolvedValue(records);
      const populate = vi.fn().mockReturnValue({ lean });

      mocks.accessFind.mockReturnValue({ populate });

      const result = await service.findAllWithAccess({
        petId,
        requesterId: ownerId,
      } as any);

      expect(result).toEqual(records);

      expect(mocks.accessFind).toHaveBeenCalledWith({
        petId,
        status: "active",
      });

      expect(populate).toHaveBeenCalledWith(
        "userId",
        "firstName lastName clinicName",
      );

      expect(lean).toHaveBeenCalled();
    });

    it("should throw an error if the pet does not exist", async () => {
      mocks.petFindById.mockResolvedValue(null);

      await expect(
        service.findAllWithAccess({
          petId,
          requesterId: ownerId,
        } as any),
      ).rejects.toThrow("Pet not found");

      expect(mocks.accessFind).not.toHaveBeenCalled();
    });

    it("should reject requests from a non-owner", async () => {
      mocks.petFindById.mockResolvedValue({
        userId: {
          toString: () => "anotherOwner",
        },
      });

      await expect(
        service.findAllWithAccess({
          petId,
          requesterId: ownerId,
        } as any),
      ).rejects.toThrow("User is not the owner of the pet");

      expect(mocks.accessFind).not.toHaveBeenCalled();
    });
  });

  // ==========================================
  // CHECK WHETHER ACTIVE ACCESS EXISTS
  // ==========================================

  describe("existsByUserIdAndPetId()", () => {
    it("should return true when active access exists", async () => {
      mocks.accessFindOne.mockReturnValue({
        lean: vi.fn().mockResolvedValue({
          _id: "access123",
          userId: vetId,
          petId,
          status: "active",
        }),
      });

      const result = await service.existsByUserIdAndPetId(vetId, petId);

      expect(result).toBe(true);

      expect(mocks.accessFindOne).toHaveBeenCalledWith({
        userId: vetId,
        petId,
        status: "active",
      });
    });

    it("should return false when active access does not exist", async () => {
      mocks.accessFindOne.mockReturnValue({
        lean: vi.fn().mockResolvedValue(null),
      });

      const result = await service.existsByUserIdAndPetId(vetId, petId);

      expect(result).toBe(false);
    });
  });

  // ==========================================
  // DELETE ACCESS RECORDS
  // ==========================================

  describe("deleteAllByPetId()", () => {
    it("should delete all access records associated with a pet", async () => {
      mocks.accessDeleteMany.mockResolvedValue({
        acknowledged: true,
        deletedCount: 2,
      });

      await expect(service.deleteAllByPetId(petId)).resolves.toBeUndefined();

      expect(mocks.accessDeleteMany).toHaveBeenCalledWith({
        petId,
      });
    });

    it("should propagate database errors", async () => {
      mocks.accessDeleteMany.mockRejectedValue(new Error("Database error"));

      await expect(service.deleteAllByPetId(petId)).rejects.toThrow(
        "Database error",
      );
    });
  });
});
