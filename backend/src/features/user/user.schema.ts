import { z } from "zod";

export const createUserSchema = z.discriminatedUnion("role", [
  z.object({
    role: z.literal("OWNER"),
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
  }),
  z.object({
    role: z.literal("VETERINARIAN"),
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
    clinicName: z.string(),
    veterinaryLicenseNumber: z.string(),
  }),
  z.object({
    role: z.literal("LGU"),
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
  }),
  z.object({
    role: z.literal("ADMIN"),
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
  }),
]);

export const userQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  search: z.string().trim().min(0).optional(),
  role: z.enum(["OWNER", "VETERINARIAN", "LGU", "ADMIN", "ALL"]).optional(),
});
