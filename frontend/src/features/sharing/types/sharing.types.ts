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
