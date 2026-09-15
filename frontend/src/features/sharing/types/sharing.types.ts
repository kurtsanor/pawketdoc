import type { Pet } from "@/features/pet/types/pet.types";
import type { PaginatedRecords } from "@/features/record/types/record.types";

export type GeneratedShareableLink = {
  expiresAt: string; // ISO 8601 date string
  token: string; // The generated sharing token
};

export type SharedPet = {
  pet: Pet;
  expiresAt: string; // ISO 8601 date string
};

export type SharedRecord = {
  paginatedRecords: PaginatedRecords;
  expiresAt: string; // ISO 8601 date string
};

export type PaginatedSharedPets = {
  results: SharedPetDto[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};

export type SharedPetDto = {
  _id: string;
  petId: {
    _id: string;
    name: string;
    species: "Dog" | "Cat";
    breed: string;
    photoUrl?: string;
    userId: {
      _id: string;
      firstName: string;
      lastName: string;
      role: string;
    };
    gender: "Male" | "Female";
  };
};
