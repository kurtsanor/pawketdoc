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

// Inclusive date specification (where the specified dates are included in the range).
// It should be interpreted as a range only if `dateUntil` is provided.
type DateSpec = {
  date : Date,
  dateUntil? : Date,
};

export type PetGeneticsParametersDto = {
  // TODO: This union seriously needs some reconsideration. What about "dog" (lowecase),
  // or "Rabbit", maybe even "Hamster"?
  expectedSpecies? : "Dog" | "Cat",
  expectedBreed? : string,
};


export type PetSearchParametersDto = {
  expectedNamePattern? : string | RegExp,
  // TODO: Same as last concern, unless users' options are simplified to two buttons for
  // male and female, rather than typing them out.
  expectedGender? : "Male" | "Female",

  expectedBirthdateRange? : DateSpec,
  expectedGenetics? : PetGeneticsParametersDto,
  // sortingDirection : ??,
  // sortingBase : ??, // Which data is being sorted.
};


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