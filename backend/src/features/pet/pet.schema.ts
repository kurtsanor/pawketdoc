import { isValidObjectId } from "mongoose";
import z, { date } from "zod";


export const PetSchema = z.object({
    userId : z.string().refine(
        isValidObjectId,
        { message: "Invalid ObjectId" }
    ),

    name : z.string()
        .max(256)
        .nonoptional(),
        
    gender : z.enum(["Male", "Female"]),
    birthdate : z.coerce.date()
        .refine(
            date => date <= new Date(),
            { message : "Birthdate cannot be in the future." }
        ),
    
    species : z.enum(["Dog", "Cat"]),
    breed : z.string()
        .max(512)
        .nonempty(),
    
    // NOTE: This should still be manually validated if the URL is indeed
    // pointing to an image, not merely just by extension. If zod has to
    // check the media type of the URL for every parse, I figure that
    // would be very slow.
    photoUrl : z.url()
        .exactOptional()
})


export const NewPetDtoSchema = PetSchema // Contextual alias
export const UpdatePetDtoSchema = PetSchema.partial()