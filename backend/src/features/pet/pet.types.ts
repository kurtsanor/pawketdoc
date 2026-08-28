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


// Search-related types


// TODO: Deciding whether the full Pet object should be included, or omit a few
// fields.
export type PetSearchResultEntryDto = Pick<Pet,
  "name"
  | "species"
  | "gender"
  | "breed"
  | "userId"
  | "photoUrl"
>


export type PetSearchResultsDto = {
  // TODO: Pagination? Should we have pagination here? I added the results array for now
  // in case we need it.
  //nextPage : ??,
  //previousPage : ??,
  //pageNo : ??,

  results : [PetSearchResultEntryDto],
}