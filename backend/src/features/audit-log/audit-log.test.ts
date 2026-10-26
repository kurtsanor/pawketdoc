import { beforeEach, describe, expect, it, vi } from "vitest";
import { Types } from "mongoose";

const { mockAuditLog, mockUser, mockPet } = vi.hoisted(() => ({
  mockAuditLog: {
    create: vi.fn(),
    find: vi.fn(),
    countDocuments: vi.fn(),
  },
  mockUser: {
    find: vi.fn(),
  },
  mockPet: {
    find: vi.fn(),
  },
}));

vi.mock("./audit-log.model.js", () => ({
  AuditLogModel: mockAuditLog,
}));

vi.mock("../user/user.model.js", () => ({
  UserModel: mockUser,
}));

vi.mock("../pet/pet.model.js", () => ({
  PetModel: mockPet,
}));

import { AuditLogService } from "./audit-log.service.js";

type QueryChain = {
  select: ReturnType<typeof vi.fn>;
  populate: ReturnType<typeof vi.fn>;
  sort: ReturnType<typeof vi.fn>;
  skip: ReturnType<typeof vi.fn>;
  limit: ReturnType<typeof vi.fn>;
  lean: ReturnType<typeof vi.fn>;
};

function makeQueryChain<T>(result: T): QueryChain {
  const chain = {} as QueryChain;

  chain.select = vi.fn().mockReturnValue(chain);
  chain.populate = vi.fn().mockReturnValue(chain);
  chain.sort = vi.fn().mockReturnValue(chain);
  chain.skip = vi.fn().mockReturnValue(chain);
  chain.limit = vi.fn().mockReturnValue(chain);
  chain.lean = vi.fn().mockResolvedValue(result);

  return chain;
}

describe("AuditLogService", () => {
  let service: AuditLogService;

  const actorId = new Types.ObjectId();
  const petId = new Types.ObjectId();
  const ownerId = new Types.ObjectId();
  const logId = new Types.ObjectId();

  const baseFilters = {
    page: 1,
    limit: 10,
  };

  beforeEach(() => {
    vi.clearAllMocks();

    service = new AuditLogService();

    mockAuditLog.create.mockResolvedValue({
      _id: logId,
      action: "CREATE",
      entity: "Pet",
      entityId: petId,
      actorId,
    });

    mockAuditLog.find.mockImplementation(() => makeQueryChain([]));
    mockAuditLog.countDocuments.mockResolvedValue(0);
    mockUser.find.mockImplementation(() => makeQueryChain([]));
    mockPet.find.mockImplementation(() => makeQueryChain([]));
  });

  describe("create", () => {
    it("should create an audit log with an entity ID", async () => {
      const payload = {
        actorId,
        action: "CREATE",
        entity: "Pet",
        entityId: petId,
        metadata: {
          petId: petId.toString(),
        },
      } as any;

      const result = await service.create(payload);

      expect(mockAuditLog.create).toHaveBeenCalledWith({
        actorId,
        action: "CREATE",
        entity: "Pet",
        entityId: petId,
        metadata: {
          petId: petId.toString(),
        },
      });

      expect(result).toBeDefined();
      expect(result._id).toEqual(logId);
    });

    it("should omit entityId when it is not provided", async () => {
      const payload = {
        actorId,
        action: "LOGIN",
        entity: "User",
      } as any;

      await service.create(payload);

      expect(mockAuditLog.create).toHaveBeenCalledWith({
        actorId,
        action: "LOGIN",
        entity: "User",
      });
    });

    it("should propagate errors from AuditLogModel.create", async () => {
      mockAuditLog.create.mockRejectedValue(new Error("Database error"));

      await expect(
        service.create({
          actorId,
          action: "CREATE",
          entity: "Pet",
        } as any),
      ).rejects.toThrow("Database error");
    });
  });

  describe("findPaginated", () => {
    it("should return audit logs and pagination metadata", async () => {
      const logs = [
        {
          _id: logId,
          actorId: {
            _id: actorId,
            firstName: "John",
            lastName: "Doe",
            email: "john@example.com",
            role: "ADMIN",
          },
          action: "CREATE",
          entity: "Pet",
          metadata: {},
          createdAt: new Date("2026-10-20T10:00:00.000Z"),
        },
      ];

      mockAuditLog.find.mockImplementation(() => makeQueryChain(logs));
      mockAuditLog.countDocuments.mockResolvedValue(25);

      const result = await service.findPaginated({
        page: 2,
        limit: 10,
      } as any);

      expect(result.data).toEqual(logs);
      expect(result.pagination).toEqual({
        page: 2,
        limit: 10,
        total: 25,
        totalPages: 3,
      });

      expect(mockAuditLog.find).toHaveBeenCalledWith({});
      expect(mockAuditLog.countDocuments).toHaveBeenCalledWith({});
    });

    it("should return an empty result when no audit logs exist", async () => {
      mockAuditLog.find.mockImplementation(() => makeQueryChain([]));
      mockAuditLog.countDocuments.mockResolvedValue(0);

      const result = await service.findPaginated({
        page: 1,
        limit: 10,
      } as any);

      expect(result.data).toEqual([]);
      expect(result.pagination).toEqual({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
      });
    });

    it("should apply actor, action, entity, and date filters", async () => {
      const fromDate = new Date("2026-10-01T00:00:00.000Z");
      const toDate = new Date("2026-10-31T23:59:59.999Z");

      await service.findPaginated({
        page: 1,
        limit: 10,
        actorId: actorId.toString(),
        action: "CREATE",
        entity: "Pet",
        fromDate,
        toDate,
      } as any);

      const expectedQuery = {
        actorId: actorId.toString(),
        action: "CREATE",
        entity: "Pet",
        createdAt: {
          $gte: fromDate,
          $lte: toDate,
        },
      };

      expect(mockAuditLog.find).toHaveBeenCalledWith(expectedQuery);
      expect(mockAuditLog.countDocuments).toHaveBeenCalledWith(expectedQuery);
    });

    it("should apply only the fromDate filter when toDate is omitted", async () => {
      const fromDate = new Date("2026-10-01T00:00:00.000Z");

      await service.findPaginated({
        ...baseFilters,
        fromDate,
      } as any);

      expect(mockAuditLog.find).toHaveBeenCalledWith({
        createdAt: {
          $gte: fromDate,
        },
      });
    });

    it("should apply only the toDate filter when fromDate is omitted", async () => {
      const toDate = new Date("2026-10-31T23:59:59.999Z");

      await service.findPaginated({
        ...baseFilters,
        toDate,
      } as any);

      expect(mockAuditLog.find).toHaveBeenCalledWith({
        createdAt: {
          $lte: toDate,
        },
      });
    });

    it("should apply pagination and sorting to the audit log query", async () => {
      const chain = makeQueryChain([]);

      mockAuditLog.find.mockReturnValue(chain);

      await service.findPaginated({
        page: 3,
        limit: 5,
      } as any);

      expect(chain.populate).toHaveBeenCalledWith(
        "actorId",
        "firstName lastName email role",
      );
      expect(chain.sort).toHaveBeenCalledWith({
        createdAt: -1,
      });
      expect(chain.skip).toHaveBeenCalledWith(10);
      expect(chain.limit).toHaveBeenCalledWith(5);
      expect(chain.lean).toHaveBeenCalled();
    });

    it("should search actor names using separate search words", async () => {
      const actorIds = [{ _id: actorId }];

      mockUser.find
        .mockReturnValueOnce(makeQueryChain(actorIds))
        .mockReturnValueOnce(makeQueryChain([]));

      await service.findPaginated({
        ...baseFilters,
        search: "John Doe",
      } as any);

      expect(mockUser.find).toHaveBeenNthCalledWith(1, {
        $and: [
          {
            $or: [
              {
                firstName: {
                  $regex: "John",
                  $options: "i",
                },
              },
              {
                lastName: {
                  $regex: "John",
                  $options: "i",
                },
              },
            ],
          },
          {
            $or: [
              {
                firstName: {
                  $regex: "Doe",
                  $options: "i",
                },
              },
              {
                lastName: {
                  $regex: "Doe",
                  $options: "i",
                },
              },
            ],
          },
        ],
      });

      expect(mockAuditLog.find).toHaveBeenCalledWith({
        $or: [
          {
            actorId: {
              $in: [actorId],
            },
          },
        ],
      });
    });

    it("should escape special regex characters in the search term", async () => {
      mockUser.find
        .mockReturnValueOnce(makeQueryChain([]))
        .mockReturnValueOnce(makeQueryChain([]));

      await service.findPaginated({
        ...baseFilters,
        search: "John.*",
      } as any);

      expect(mockUser.find).toHaveBeenNthCalledWith(1, {
        $and: [
          {
            $or: [
              {
                firstName: {
                  $regex: "John\\.\\*",
                  $options: "i",
                },
              },
              {
                lastName: {
                  $regex: "John\\.\\*",
                  $options: "i",
                },
              },
            ],
          },
        ],
      });
    });

    it("should search by entity ID when the search term is a valid ObjectId", async () => {
      const searchId = new Types.ObjectId();

      mockUser.find
        .mockReturnValueOnce(makeQueryChain([]))
        .mockReturnValueOnce(makeQueryChain([]));

      await service.findPaginated({
        ...baseFilters,
        search: searchId.toString(),
      } as any);

      expect(mockAuditLog.find).toHaveBeenCalledWith({
        $or: [
          {
            actorId: {
              $in: [],
            },
          },
          {
            entityId: searchId,
          },
        ],
      });
    });

    it("should not search entity IDs when the search term is not a valid ObjectId", async () => {
      mockUser.find
        .mockReturnValueOnce(makeQueryChain([]))
        .mockReturnValueOnce(makeQueryChain([]));

      await service.findPaginated({
        ...baseFilters,
        search: "not-an-object-id",
      } as any);

      expect(mockAuditLog.find).toHaveBeenCalledWith({
        $or: [
          {
            actorId: {
              $in: [],
            },
          },
        ],
      });
    });

    it("should resolve pet IDs and owner IDs in nested metadata", async () => {
      const nestedPetId = new Types.ObjectId();
      const nestedOwnerId = new Types.ObjectId();
      const nestedPetIdString = new Types.ObjectId().toString();

      const logs = [
        {
          _id: logId,
          actorId,
          action: "UPDATE",
          entity: "Pet",
          metadata: {
            petId: nestedPetId,
            userId: nestedOwnerId.toString(),
            changes: {
              petId: nestedPetIdString,
              userId: nestedOwnerId,
            },
            relatedPets: [
              {
                petId: nestedPetId,
              },
            ],
          },
        },
      ];

      mockAuditLog.find.mockImplementation(() => makeQueryChain(logs));

      mockPet.find.mockReturnValueOnce(
        makeQueryChain([
          {
            _id: nestedPetId,
            name: "Mikado",
            userId: ownerId,
          },
          {
            _id: new Types.ObjectId(nestedPetIdString),
            name: "Luna",
            userId: null,
          },
        ]),
      );

      mockUser.find.mockReturnValueOnce(
        makeQueryChain([
          {
            _id: nestedOwnerId,
            firstName: "Jane",
            lastName: "Doe",
          },
          {
            _id: ownerId,
            firstName: "Pet",
            lastName: "Owner",
          },
        ]),
      );

      const result = await service.findPaginated({
        ...baseFilters,
      } as any);

      expect(mockPet.find).toHaveBeenCalledWith({
        _id: {
          $in: expect.arrayContaining([
            nestedPetId,
            new Types.ObjectId(nestedPetIdString),
          ]),
        },
      });

      expect(mockUser.find).toHaveBeenCalledWith({
        _id: {
          $in: expect.arrayContaining([nestedOwnerId, ownerId]),
        },
      });

      expect(result.data[0]!.metadata).toEqual({
        petId: "Mikado",
        userId: "Jane Doe",
        changes: {
          petId: "Luna",
          userId: "Jane Doe",
        },
        relatedPets: [
          {
            petId: "Mikado",
          },
        ],
      });

      // Formatting should not mutate the original audit entry.
      expect(logs[0]!.metadata.petId).toBe(nestedPetId);
    });

    it("should convert dates in metadata to ISO strings", async () => {
      const createdDate = new Date("2026-10-20T10:00:00.000Z");

      const logs = [
        {
          _id: logId,
          actorId,
          action: "UPDATE",
          entity: "Pet",
          metadata: {
            occurredAt: createdDate,
          },
        },
      ];

      mockAuditLog.find.mockImplementation(() => makeQueryChain(logs));

      const result = await service.findPaginated({
        ...baseFilters,
      } as any);

      expect(result.data[0]!.metadata).toEqual({
        occurredAt: createdDate.toISOString(),
      });
    });

    it("should preserve an empty metadata object", async () => {
      const logs = [
        {
          _id: logId,
          actorId,
          action: "LOGIN",
          entity: "User",
          metadata: {},
        },
      ];

      mockAuditLog.find.mockImplementation(() => makeQueryChain(logs));

      const result = await service.findPaginated({
        ...baseFilters,
      } as any);

      expect(result.data[0]!.metadata).toEqual({});
    });

    it("should propagate errors from the audit log query", async () => {
      mockAuditLog.find.mockImplementation(() => {
        throw new Error("Audit log query failed");
      });

      await expect(
        service.findPaginated({
          ...baseFilters,
        } as any),
      ).rejects.toThrow("Audit log query failed");
    });

    it("should propagate errors from countDocuments", async () => {
      mockAuditLog.countDocuments.mockRejectedValue(
        new Error("Count query failed"),
      );

      await expect(
        service.findPaginated({
          ...baseFilters,
        } as any),
      ).rejects.toThrow("Count query failed");
    });

    it("should propagate errors from the actor search query", async () => {
      mockUser.find.mockImplementation(() => {
        throw new Error("User search failed");
      });

      await expect(
        service.findPaginated({
          ...baseFilters,
          search: "John Doe",
        } as any),
      ).rejects.toThrow("User search failed");
    });
  });
});
