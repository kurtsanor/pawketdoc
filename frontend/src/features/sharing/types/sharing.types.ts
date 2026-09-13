import type { Pet } from "@/features/pet/types/pet.types";

export type GeneratedShareableLink = {
  expiresAt: string; // ISO 8601 date string
  token: string; // The generated sharing token
};

export type SharedPet = {
  pet: Pet;
  expiresAt: string; // ISO 8601 date string
};
