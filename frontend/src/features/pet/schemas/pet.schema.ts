import z from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/png"];

const petphotoSchema = z
  .custom<FileList>()
  .refine((files) => files?.length === 1, "Proof document is required")
  .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, "Max file size is 5MB")
  .refine(
    (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
    "Only .jpg and .png files are accepted",
  );

export const createPetSchema = z.object({
  name: z.string().min(1, "Name is required"),
  gender: z.enum(["Male", "Female"]),
  species: z.string().min(1, "Species is required"),
  breed: z.string().min(1, "Breed is required"),
  birthdate: z
    .date()
    // Define a function that returns the date normalized to end-of-day
    .max(
      (() => {
        const now = new Date();
        now.setHours(23, 59, 59, 999); // Normalized to 11:59:59 PM today
        return now;
      })(),
      "Birthdate cannot be in the future",
    ),
  biography: z.string().max(1024).optional(),
  isNeutered: z.boolean(),
  weight: z
    .string()
    .optional()
    .refine(
      (value) =>
        value === undefined ||
        value.trim() === "" ||
        (Number.isFinite(Number(value)) && Number(value) > 0),
      "Weight must be greater than zero.",
    ),
  photo: petphotoSchema.optional(),
});

export type CreatePetRequest = z.infer<typeof createPetSchema>;
