import { Document, Types } from "mongoose";

/**
 * Defines the structure of an Access document in the database.
 */
export type Access = Document & {
  userId: Types.ObjectId;
  petId: Types.ObjectId;
  status: "active" | "revoked";
  createdAt: Date;
  updatedAt: Date;
  revokedAt?: Date;
};

/**
 * Defines the structure of the data transfer object (DTO) for granting access to a pet.
 */
export type GrantAccessDto = {
  requesterId: string;
  toGrantUserId: string;
  petId: string;
};

/**
 * The structure of the data transfer object (DTO) for revoking access to a pet.
 */
export type RevokeAccessDto = {
  requesterId: string;
  toRevokeUserId: string;
  petId: string;
};

/**
 * The structure of the data transfer object (DTO) for finding access records related to a specific pet.
 */
export type FindAccessDto = {
  petId: string;
  requesterId: string;
};
