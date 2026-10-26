import { z } from "zod";

export const createUserSchema = z.discriminatedUnion("role", [
  z.object({
    role: z.literal("OWNER"),
    email: z.string().email(),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(200),
  }),
  z.object({
    role: z.literal("VETERINARIAN"),
    email: z.string().email(),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(200),
    clinicName: z.string().trim().min(1).max(200),
    veterinaryLicenseNumber: z.string().trim().min(1).max(100),
  }),
  z.object({
    role: z.literal("LGU"),
    email: z.string().email(),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(200),
  }),
  z.object({
    role: z.literal("ADMIN"),
    email: z.string().email(),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(200),
  }),
]);

export const userQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  search: z.string().trim().max(100).optional(),
  role: z.enum(["OWNER", "VETERINARIAN", "LGU", "ADMIN", "ALL"]).optional(),
});

/** Owners may edit only their name and location (email changes need re-verification, so excluded). */
export const updateMyProfileSchema = z
  .object({
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(200),
  })
  .strict();
