import type { Document, Types } from "mongoose";
import type { z } from "zod";
import type {
  createManufacturerSchema,
  updateManufacturerSchema,
} from "./manufacturer.schema.js";

export type Manufacturer = Document<Types.ObjectId> & {
  manufacturerName: string;
  isActive: boolean;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateManufacturerDto = z.infer<typeof createManufacturerSchema>;
export type UpdateManufacturerDto = z.infer<typeof updateManufacturerSchema>;
