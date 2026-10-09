import mongoose, { Schema } from "mongoose";
import type { Manufacturer } from "./manufacturer.types.js";

const manufacturerSchema = new Schema<Manufacturer>(
  {
    manufacturerName: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const ManufacturerModel = mongoose.model<Manufacturer>(
  "Manufacturer",
  manufacturerSchema,
);
