import { z } from "zod";
import { PHILIPPINE_LOCATION_OPTIONS } from "../constants/philippine-locations";

/**
 * The base register schema that defines the common structure and validation rules for the registration request.
 * This schema is extended for specific roles (pet-owner, veterinarian, LGU) to include additional fields and validations.
 */
const baseRegisterSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  location: z
    .string()
    .min(1, "City / Municipality is required")
    .refine(
      (val) =>
        PHILIPPINE_LOCATION_OPTIONS.includes(
          val as (typeof PHILIPPINE_LOCATION_OPTIONS)[number],
        ),
      {
        message:
          "Please select a valid Philippine city or municipality from the dropdown",
      },
    ),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),

    // Confirm Password Validation
    confirmPassword: z.string().min(1, "Please re-type your password"),

    // RA 10173: explicit consent, never pre-checked
    consent: z.boolean().refine((v) => v === true, {
      message: "You must accept the Privacy Policy and Terms to register",
    }),
});

// File validation helper for LGU/Vet uploads (Max 5MB, specific formats)
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/png", "application/pdf"];

const fileSchema = z
  .custom<FileList>()
  .refine((files) => files?.length === 1, "Proof document is required")
  .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, "Max file size is 5MB")
  .refine(
    (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
    "Only .jpg, .png, and .pdf files are accepted",
  );

/**
 * The register schema that defines the structure and validation rules for the registration request.
 * It uses a discriminated union based on the "role" field to handle different validation requirements for pet owners, veterinarians, and LGUs.
 * Each role has its own specific fields and validation rules, while sharing common fields defined in the baseRegisterSchema.
 */
export const registerSchema = z.discriminatedUnion("role", [
  // Pet Owner Branch
  baseRegisterSchema.extend({
    role: z.literal("OWNER"),
  }),

  // Veterinarian Branch
  baseRegisterSchema.extend({
    role: z.literal("VETERINARIAN"),
    prcLicense: z.string().min(1, "PRC License number is required"),
    clinicName: z.string().min(1, "Clinic name is required"),
    proofOfRegistration: fileSchema,
  }),

  // LGU Branch
  baseRegisterSchema.extend({
    role: z.literal("LGU"),
    proofOfAuthorization: fileSchema,
  }),
])

.superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
 });

export type RegisterPayload = z.infer<typeof registerSchema>;
