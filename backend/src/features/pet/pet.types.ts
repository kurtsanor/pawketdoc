import { Document, Schema } from "mongoose";

export type Pet = Document & {
  userId: Schema.Types.ObjectId;
  name: string;
  species: "Dog" | "Cat";
  breed: string;
  birthdate: Date;
  gender: "Male" | "Female";
  photoUrl?: string; // Optional field for the pet's photo URL
};
