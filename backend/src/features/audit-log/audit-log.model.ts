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

auditLogSchema.index({ createdAt: -1 });

export const AuditLogModel = mongoose.model<AuditLog>(
  "AuditLog",
  auditLogSchema,
);
