import { z } from "zod";
import { isValidObjectId } from "mongoose";

/**
 * Defines the schema for validating the data transfer object (DTO) used when granting access to a pet.
 */
export const grantAccessSchema = z
  .object({
    toGrantUserId: z.string().refine(isValidObjectId, {
      message: "Invalid user ID",
    }),
  })
  .strict();

/**
 * Defines the schema for validating the data transfer object (DTO) used when revoking access to a pet.
 */
export const revokeAccessSchema = z
  .object({
    toRevokeUserId: z.string().refine(isValidObjectId, {
      message: "Invalid user ID",
    }),
  })
  .strict();
