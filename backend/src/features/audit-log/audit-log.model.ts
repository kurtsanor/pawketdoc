import mongoose, { Schema } from "mongoose";
import { AuditLog } from "./audit-log.types.js";

const auditLogSchema = new Schema<AuditLog>(
  {
    actorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    actorRole: {
      type: String,
      enum: ["OWNER", "VETERINARIAN", "LGU", "ADMIN"],
      required: true,
    },
    action: { type: String, required: true, index: true },
    entity: { type: String, required: true, index: true, trim: true },
    entityId: { type: Schema.Types.ObjectId, required: false, index: true },
    metadata: { type: Schema.Types.Mixed, required: false },
  },
  { timestamps: true },
);

// Audit logs expire after AUDIT_LOG_RETENTION_DAYS (default 365) via a TTL index.
// NOTE: if an old non-TTL createdAt index exists, drop it once: db.auditlogs.dropIndex("createdAt_-1")
const retentionDays = Number(process.env.AUDIT_LOG_RETENTION_DAYS) || 365;
auditLogSchema.index(
  { createdAt: -1 },
  { expireAfterSeconds: retentionDays * 24 * 60 * 60 },
);

export const AuditLogModel = mongoose.model<AuditLog>(
  "AuditLog",
  auditLogSchema,
);
