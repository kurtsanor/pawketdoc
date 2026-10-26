import mongoose, { Schema } from "mongoose";
import { Pet } from "./pet.types.js";

/**
 * PetSchema defines the structure of the pet document in MongoDB.
 * It includes fields like userId, name, species, breed, birthdate, gender, biography, and an optional photoUrl.
 * The userId field is a reference to the User model, establishing a relationship between pets and their owners.
 * The timestamps option automatically adds createdAt and updatedAt fields to the schema.
 */
const petSchema = new Schema<Pet>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    species: { type: String, enum: ["Dog", "Cat"], required: true },
    breed: { type: String, required: true },
    birthdate: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female"], required: true },
    isNeutered: { type: Boolean, required: true },
    weight: { type: Number, min: 0.01, required: false },
    weightUpdatedAt: { type: Date, required: false },
    biography: { type: String, required: false }, // Optional field for the pet's biography
    photoUrl: { type: String, required: false }, // Optional field for the pet's photo URL
    photoPublicId: { type: String, required: false },
    photoResourceType: { type: String, required: false },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

export const PetModel = mongoose.model<Pet>("Pet", petSchema);
