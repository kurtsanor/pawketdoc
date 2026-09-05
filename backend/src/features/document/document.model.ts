import mongoose, { Schema } from "mongoose";
import type { PetDocument } from "./document.types.js";

/**
 * Mongoose schema for the PetDocument model, representing documents associated with pets.
 * Each document is linked to a pet and a user, and contains metadata about the uploaded file.
 * The schema includes indexes for efficient querying by petId and userId.
 */
const documentSchema = new Schema<PetDocument>(
  {
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    publicId: { type: String, required: true },
    fileName: { type: String, required: true, trim: true },
    mimeType: { type: String, required: true },
    resourceType: {
      type: String,
      enum: ["image", "video", "raw"],
      required: true,
    },
    format: { type: String, required: true },
  },
  { timestamps: true },
);

documentSchema.index({ petId: 1, createdAt: -1 });
documentSchema.index({ userId: 1 });

export const PetDocumentModel = mongoose.model<PetDocument>(
  "PetDocument",
  documentSchema,
);
