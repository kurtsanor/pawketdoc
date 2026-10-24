import z from "zod";

export const PetSchema = z.object({
  name: z.string().max(256).nonoptional(),
  gender: z.enum(["Male", "Female"]),
  birthdate: z.coerce.date().refine((date) => date <= new Date(), {
    message: "Birthdate cannot be in the future.",
  }),
  species: z.enum(["Dog", "Cat"]),
  breed: z.string().max(512).nonempty(),
  biography: z.string().max(1024).optional(),
  isNeutered: z.preprocess((value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  }, z.boolean()),
  weight: z.preprocess(
    (value) => value === "" || value === null ? undefined : value,
    z.coerce
      .number()
      .positive("Weight must be greater than zero.")
      .optional()
  ),
});

export const NewPetDtoSchema = PetSchema; // Contextual alias
export const UpdatePetDtoSchema = PetSchema.partial();

export const petQuerySchema = z.object({
  name: z.string().max(256).optional(),
  nameMatching: z.enum(["true", "false"]).optional(),
  species: z.enum(["Dog", "Cat"]).optional(),
  breed: z.string().max(512).optional(),
  gender: z.enum(["Male", "Female"]).optional(),
  isNeutered: z.preprocess((value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  }, z.boolean().optional()),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
});

export type PetQuerySchema = z.infer<typeof petQuerySchema>;
