import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId");

const manufacturerFields = z.object({
  manufacturerName: z.string().trim().min(1, "Manufacturer name is required"),
  isActive: z.boolean(),
  isVerified: z.boolean(),
});

export const createManufacturerSchema = manufacturerFields.extend({
  isActive: z.boolean().default(true),
  isVerified: z.boolean().default(false),
});

export const updateManufacturerSchema = manufacturerFields.partial().refine(
  (data) => Object.values(data).some((value) => value !== undefined),
  "At least one field must be provided",
);

export const manufacturerParamsSchema = z.object({ manufacturerId: objectId });
