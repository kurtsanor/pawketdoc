import { Document, QueryFilter, Types } from "mongoose";


export type BasePet = {
  userId: Types.ObjectId;

  name : string,
  gender : "Male" | "Female",
  birthdate : Date,

  species : "Dog" | "Cat",
  breed : string,

  photoUrl?: string,
}


export type Pet = Document & BasePet


// DB DTOs

export type NewPetDto = BasePet // Contextual alias
export type UpdatePetDto = Partial<BasePet>

export type SearchPetDto = QueryFilter<Pet>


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