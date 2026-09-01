import mongoose, { Schema } from "mongoose";
import { Access } from "./access.types.js";

/**
 * The Access schema defines the structure of the access documents in the database.
 * Each access document represents a relationship between a user and a pet, indicating
 * whether the user has access to the pet's information.
 */
const accessSchema = new Schema<Access>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    petId: {
      type: Schema.Types.ObjectId,
      ref: "Pet",
      required: true,
      index: true,
    },
    status: { type: String, enum: ["active", "revoked"], default: "active" },
    revokedAt: { type: Date, required: false },
  },
  { timestamps: true },
);

accessSchema.index({ userId: 1, petId: 1 }, { unique: true });

export const AccessModel = mongoose.model<Access>("Access", accessSchema);
