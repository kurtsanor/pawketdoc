import { Document, QueryFilter, Types } from "mongoose";

export type BasePet = {
  userId: Types.ObjectId;
  name: string;
  gender: "Male" | "Female";
  birthdate: Date;
  species: "Dog" | "Cat";
  breed: string;
  isNeutered: boolean;
  weight?: number | undefined;
  weightUpdatedAt?: Date | undefined;
  biography?: string | undefined; // Optional field for the pet's biography
  photoUrl?: string | undefined; // Optional field for the pet's photo URL
  photoPublicId?: string | undefined; // Cloud storage ID, kept so the file can be deleted
  photoResourceType?: string | undefined;
};

export type Pet = Document & BasePet;

// DB DTOs

export type NewPetDto = Omit<BasePet, "photoUrl"> & {
  photo: Buffer;
}; // Contextual alias

export type UpdatePetDto = Omit<Partial<BasePet>, "photoUrl"> & {
  photo?: Buffer;
};

export type SearchPetDto = QueryFilter<Pet>;

// Search-related types

// TODO: Deciding whether the full Pet object should be included, or omit a few
// fields.
export type PetSearchResultEntryDto = Pick<
  Pet,
  "name" | "species" | "gender" | "breed" | "userId" | "photoUrl"
>;

export type PetSearchResultsDto = {
  // TODO: Pagination? Should we have pagination here? I added the results array for now
  // in case we need it.
  //nextPage : ??,
  //previousPage : ??,
  //pageNo : ??,

  results: [PetSearchResultEntryDto];
};

export type PaginatedPets = {
  pets: PetSearchResultEntryDto[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};

export type PaginatedSharedPets = {
  results: [SharedPet];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};

export type SharedPet = {
  _id: Types.ObjectId;
  petId: {
    _id: Types.ObjectId;
    name: string;
    userId: {
      _id: Types.ObjectId;
      firstName: string;
      lastName: string;
      role: string;
    };
    gender: "Male" | "Female";
  };
  species: "Dog" | "Cat";
  breed: string;
  photoUrl?: string;
};
