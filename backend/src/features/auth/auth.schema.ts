import z from "zod";

// Multipart forms send booleans as strings, so accept both.
const consentField = z.union([z.literal(true), z.literal("true")], {
  error: "You must accept the Privacy Policy and Terms to continue",
});

const MemoryFileSchema = z.object({
  originalname: z.string({ error: "Filename is required" }),
  mimetype: z
    .string()
    .refine(
      (type) =>
        ["image/jpeg", "image/png", "image/webp", "application/pdf"].includes(
          type,
        ),
      { message: "Only PDF, JPEG, PNG, and WebP files are allowed" },
    ),
  size: z.number().max(5 * 1024 * 1024, "File size must not exceed 5MB"),
  buffer: z.any(),
});

const registerBodySchema = z.discriminatedUnion("role", [
  z.object({
    role: z.literal("OWNER"),
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
    consent: consentField,
  }),
  z.object({
    role: z.literal("VETERINARIAN"),
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    location: z.string(),
    consent: consentField,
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
    consent: consentField,
  }),
]);

// Combine the flat body schema with the files array using an intersection
export const registerSchema = z
  .object({
    files: z.array(MemoryFileSchema).optional(),
  })
  .and(registerBodySchema) // Merges them so everything sits flat at the top level
  .superRefine((data, ctx) => {
    const userRole = data.role;
    const uploadedFiles = data.files || [];

    if (userRole === "VETERINARIAN" && uploadedFiles.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["files"],
        message:
          "Veterinarians must upload at least one registration proof document.",
      });
    }

    if (userRole === "LGU" && uploadedFiles.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["files"],
        message: "LGU accounts must upload an official authorization document.",
      });
    }
  });

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const verifyEmailSchema = z.object({
  token: z.string().min(1),
});

export const resendVerificationSchema = z.object({
  email: z.email(),
});

export const setupAccountSchema = z
  .object({
    token: z.string().min(1),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
    consent: consentField,
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
