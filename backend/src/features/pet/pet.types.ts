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
}




export type PetSearchResultEntryDto = {
  // TODO: Schema doesn't seem to have petId, unlike the documents. Will assume this for
  // now.
  petId : Schema.Types.ObjectId,
  name : string,
  species : string,
  breed : string,
}


export type PetSearchResultsDto = {
  // TODO: Pagination? Should we have pagination here? I added the results array for now
  // in case we need it.
  //nextPage : ??,
  //previousPage : ??,
  //pageNo : ??,

  results : [PetSearchResultEntryDto],
}