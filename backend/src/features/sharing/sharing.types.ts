import type { Types } from "mongoose";
import type { z } from "zod";
import type { searchVerifiedVetsSchema } from "./sharing.schema.js";

export type Sharing = {
  tokenHash: string;
  petId: Types.ObjectId;
  ownerId: Types.ObjectId;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type PetSharingDto = { petId: string; requesterId: string };
export type VetAccessDto = PetSharingDto & { vetId: string };
export type SearchVerifiedVetsDto = z.infer<typeof searchVerifiedVetsSchema>;
export type SharingLink = { token: string; expiresAt: Date };
export type SharedFileSource = {
  fileName: string;
  publicId: string;
  format: string;
  resourceType: string;
};
export type SharedFile = { fileName: string; url: string };
