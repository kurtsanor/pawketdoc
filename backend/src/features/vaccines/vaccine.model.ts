import mongoose, { Schema, type Types } from "mongoose";
import { VACCINE_SPECIES, type Vaccine } from "./vaccine.types.js";
import { ManufacturerModel } from "./manufacturer/manufacturer.model.js";

const vaccineSchema = new Schema<Vaccine>(
  {
    vaccineName: { type: String, required: true, trim: true },
    manufacturerIds: {
      type: [{ type: Schema.Types.ObjectId, ref: ManufacturerModel.modelName }],
      required: true,
      validate: [
        {
          validator: (ids: Types.ObjectId[]) => ids.length > 0,
          message: "At least one manufacturer is required",
        },
        {
          validator: (ids: Types.ObjectId[]) =>
            new Set(ids.map((id) => id.toString())).size === ids.length,
          message: "Manufacturer IDs must be unique",
        },
        {
          validator: async (ids: Types.ObjectId[]) => {
            if (!ids.length) return false;
            const count = await ManufacturerModel.countDocuments({
              _id: { $in: ids },
            });
            return count === ids.length;
          },
          message: "One or more manufacturers do not exist",
        },
      ],
    },
    approvalStatus: { type: String, enum: ["APPROVED", "PENDING"], default: "APPROVED" },
    requestedAt: Date,
    requestedBy: { type: Schema.Types.ObjectId, ref: "User" },
    requestRecordId: { type: Schema.Types.ObjectId, ref: "Record" },
    species: { type: String, enum: VACCINE_SPECIES, required: true },
    isActive: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false }, 
  },
  { timestamps: true },
);

export const VaccineModel = mongoose.model<Vaccine>("Vaccine", vaccineSchema);
