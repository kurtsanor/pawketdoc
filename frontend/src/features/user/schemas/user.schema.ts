import { z } from "zod";

const createUserSchema = z.discriminatedUnion("role", [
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

export type CreateUserSchema = z.infer<typeof createUserSchema>;
