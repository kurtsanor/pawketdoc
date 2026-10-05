import { injectable } from "tsyringe";
import { Types } from "mongoose";
import { AuditLogModel } from "./audit-log.model.js";
import { UserModel } from "../user/user.model.js";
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

    if (filters.search) {
      const escapedSearch = filters.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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

      if (Types.ObjectId.isValid(filters.search)) {
        searchConditions.push({ entityId: new Types.ObjectId(filters.search) });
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
        .populate("actorId", "firstName lastName email role")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(filters.limit)
        .lean(),
      AuditLogModel.countDocuments(query),
    ]);

    return {
      data,
      pagination: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  }
}
