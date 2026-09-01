import z from "zod";

export const PetSchema = z.object({
  name: z.string().max(256).nonoptional(),
  gender: z.enum(["Male", "Female"]),
  birthdate: z.coerce.date().refine((date) => date <= new Date(), {
    message: "Birthdate cannot be in the future.",
  }),
  species: z.enum(["Dog", "Cat"]),
  breed: z.string().max(512).nonempty(),
});

export const NewPetDtoSchema = PetSchema; // Contextual alias
export const UpdatePetDtoSchema = PetSchema.partial();
