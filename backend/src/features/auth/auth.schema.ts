import z from "zod";

/**
 * Schema for validating the registration payload based on the user's role.
 * It uses a discriminated union to differentiate between the different user roles (OWNER, VETERINARIAN, LGU).
 * Each role has its own specific validation requirements.
 */
export const registerSchema = z.discriminatedUnion("role", [
  z.object({
    role: z.literal("OWNER"),
    email: z.email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
  }),
  z.object({
    role: z.literal("VETERINARIAN"),
    email: z.email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
    clinicName: z.string(),
    veterinaryLicenseNumber: z.string(),
  }),
  z.object({
    role: z.literal("LGU"),
    email: z.email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
  }),
]);
