import { Schema, model } from "mongoose";
import type { Share } from "./sharing.types.js";

/**
 * Stores temporary access to a pet's records using a hashed sharing token.
 */
const shareSchema = new Schema<Share>(
  {
    tokenHash: { type: String, required: true, unique: true },
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true },
);

shareSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const ShareModel = model<Share>("Share", shareSchema);
