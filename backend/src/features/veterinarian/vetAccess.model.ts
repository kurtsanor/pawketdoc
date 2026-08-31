import mongoose, { Schema } from "mongoose";
import { VetAccess } from "./vetAccess.types.js";

const vetAccessSchema = new Schema<VetAccess>(
  {
    vetId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true, index: true },
    grantedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["active", "revoked"], default: "active" },
    grantedAt: { type: Date, default: Date.now },
    revokedAt: { type: Date, required: false },
  },
  { timestamps: true },
);

vetAccessSchema.index({ vetId: 1, petId: 1 }, { unique: true });

export const VetAccessModel = mongoose.model<VetAccess>("VetAccess", vetAccessSchema);