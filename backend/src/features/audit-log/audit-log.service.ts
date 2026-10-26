import { injectable } from "tsyringe";
import { Types } from "mongoose";
import { AuditLogModel } from "./audit-log.model.js";
import { UserModel } from "../user/user.model.js";
import { PetModel } from "../pet/pet.model.js";
import {
  AuditLog,
  AuditLogFilters,
  CreateAuditLogDto,
} from "./audit-log.types.js";

@injectable()
export class AuditLogService {
  /**
   * Creates an immutable audit entry for an application action.
   * @param payload the data transfer object containing the audit entry metadata.
   * @returns the newly created audit log document.
   */
  async create(payload: CreateAuditLogDto): Promise<AuditLog> {
    const { entityId, ...auditLogData } = payload;

    return AuditLogModel.create({
      ...auditLogData,
      ...(entityId ? { entityId } : {}),
    });
  }

  /**
   * Retrieves audit entries using the supplied filters and pagination.
   * @param filters the filters and pagination options for the audit log query.
   * @returns the matching audit logs and pagination metadata.
   */
  async findPaginated(filters: AuditLogFilters) {
    const query: Record<string, unknown> = {};
    const search = filters.search?.trim();

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchWords = escapedSearch.split(/\s+/).filter(Boolean);
      const actorIds = await UserModel.find({
        $and: searchWords.map((word) => ({
          $or: [
            { firstName: { $regex: word, $options: "i" } },
            { lastName: { $regex: word, $options: "i" } },
          ],
        })),
      })
        .select("_id")
        .lean();
      const searchConditions: Record<string, unknown>[] = [
        { actorId: { $in: actorIds.map(({ _id }) => _id) } },
      ];

      if (Types.ObjectId.isValid(search)) {
        searchConditions.push({ entityId: new Types.ObjectId(search) });
      }

      query.$or = searchConditions;
    }
    if (filters.actorId) query.actorId = filters.actorId;
    if (filters.action) query.action = filters.action;
    if (filters.entity) query.entity = filters.entity;
    if (filters.fromDate || filters.toDate) {
      query.createdAt = {
        ...(filters.fromDate ? { $gte: filters.fromDate } : {}),
        ...(filters.toDate ? { $lte: filters.toDate } : {}),
      };
    }

    const skip = (filters.page - 1) * filters.limit;
    const [data, total] = await Promise.all([
      AuditLogModel.find(query)
        .populate("actorId", "firstName lastName role")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(filters.limit)
        .lean(),
      AuditLogModel.countDocuments(query),
    ]);

    // Collect Pet IDs and User IDs from audit metadata.
    const petIds = new Set<string>();
    const userIds = new Set<string>();

    const collectReferences = (value: unknown, key?: string): void => {
      if (value === null || value === undefined) return;

      // Handle MongoDB ObjectIds before checking plain objects.
      if (value instanceof Types.ObjectId) {
        const id = value.toString();

        if (key === "petId") petIds.add(id);
        if (key === "userId") userIds.add(id);

        return;
      }

      if (typeof value === "string") {
        if (Types.ObjectId.isValid(value) && value.length === 24) {
          if (key === "petId") petIds.add(value);
          if (key === "userId") userIds.add(value);
        }
        return;
      }

      if (Array.isArray(value)) {
        value.forEach((item) => collectReferences(item));
        return;
      }

      if (typeof value !== "object") return;

      if (value instanceof Date) return;

      const prototype = Object.getPrototypeOf(value);

      // Avoid traversing non-plain objects.
      if (prototype !== Object.prototype && prototype !== null) return;

      for (const [nestedKey, nestedValue] of Object.entries(
        value as Record<string, unknown>,
      )) {
        collectReferences(nestedValue, nestedKey);
      }
    };

    data.forEach((log) => collectReferences(log.metadata));

    // Resolve pet IDs to names and collect their owner IDs.
    const pets = await PetModel.find({
      _id: { $in: [...petIds].map((id) => new Types.ObjectId(id)) },
    })
      .select("_id name userId")
      .lean();

    const petNames = new Map<string, string>();
    const ownerIds = new Set<string>(userIds);

    for (const pet of pets) {
      petNames.set(String(pet._id), pet.name);

      if (pet.userId) {
        ownerIds.add(String(pet.userId));
      }
    }

    // Resolve user IDs to full names.
    const owners = await UserModel.find({
      _id: { $in: [...ownerIds].map((id) => new Types.ObjectId(id)) },
    })
      .select("_id firstName lastName")
      .lean();

    const ownerNames = new Map<string, string>();

    for (const owner of owners) {
      ownerNames.set(
        String(owner._id),
        `${owner.firstName} ${owner.lastName}`.trim(),
      );
    }

    // Format metadata without modifying the saved audit entries.
    const resolveMetadata = (value: unknown, key?: string): unknown => {
      if (value === null || value === undefined) return value;

      // Convert ObjectIds to readable names when the field identifies a pet or user.
      if (value instanceof Types.ObjectId) {
        const id = value.toString();

        if (key === "petId" && petNames.has(id)) {
          return petNames.get(id);
        }

        if (key === "userId" && ownerNames.has(id)) {
          return ownerNames.get(id);
        }

        return id;
      }

      if (typeof value === "string") {
        if (key === "petId" && petNames.has(value)) {
          return petNames.get(value);
        }

        if (key === "userId" && ownerNames.has(value)) {
          return ownerNames.get(value);
        }

        return value;
      }

      if (typeof value !== "object") return value;

      if (value instanceof Date) {
        return value.toISOString();
      }

      if (Array.isArray(value)) {
        return value.map((item) => resolveMetadata(item));
      }

      const prototype = Object.getPrototypeOf(value);

      if (prototype !== Object.prototype && prototype !== null) {
        return String(value);
      }

      return Object.fromEntries(
        Object.entries(value as Record<string, unknown>).map(
          ([nestedKey, nestedValue]) => [
            nestedKey,
            resolveMetadata(nestedValue, nestedKey),
          ],
        ),
      );
    };

    const formattedData = data.map((log) => ({
      ...log,
      ...(log.metadata
        ? { metadata: resolveMetadata(log.metadata) }
        : {}),
    }));

    return {
      data: formattedData,
      pagination: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  }
}
