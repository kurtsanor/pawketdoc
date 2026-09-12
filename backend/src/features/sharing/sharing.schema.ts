import { z } from "zod";
import { isValidObjectId } from "mongoose";

const objectIdSchema = z.string().refine(isValidObjectId, { message: "Invalid ID" });

export const sharingPetParamsSchema = z.object({ petId: objectIdSchema });

export const sharingAccessParamsSchema = sharingPetParamsSchema.extend({
  vetId: objectIdSchema,
});

export const sharingTokenParamsSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/),
});

export const searchVerifiedVetsSchema = z.object({
  q: z.string().trim().max(100).default(""),
});
