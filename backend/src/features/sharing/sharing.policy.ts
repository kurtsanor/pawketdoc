import { Types } from "mongoose";
import { PetModel } from "../pet/pet.model.js";
import { VetModel } from "../user/user.model.js";
import { VetAccessModel } from "../veterinarian/vetAccess.model.js";
import { AccessModel } from "../access/access.model.js";

export const httpError = (status: number, message: string) =>
  Object.assign(new Error(message), { status });

/**
 * Ensures that the provided ID is a valid MongoDB ObjectId.
 * @param id the ID to validate
 */
export const assertId = (id: string) => {
  if (!Types.ObjectId.isValid(id)) throw httpError(400, "Invalid ID");
};

/**
 * Checks that the requester owns the pet before managing its sharing settings.
 * @param petId the ID of the pet to check
 * @param userId the ID of the requester
 * @returns the pet if the requester is its owner
 */

export async function assertOwner(petId: string, userId: string) {
  assertId(petId);
  const pet = await PetModel.findById(petId);
  if (!pet) throw httpError(404, "Pet not found");
  if (pet.userId.toString() !== userId) {
    throw httpError(403, "Only the pet owner can manage sharing");
  }
  return pet;
}

/**
 * Checks that a veterinarian is enabled, verified, and has an active access grant.
 * @param petId the ID of the pet to check
 * @param vetId the ID of the veterinarian
 * @returns whether the veterinarian can access the pet's records
 */
export async function hasVetAccess(petId: string, vetId: string) {
  const [vet, grant] = await Promise.all([
    VetModel.exists({ _id: vetId, enabled: true, isVerified: true }),
    AccessModel.exists({ petId, userId: vetId, status: "active" }),
  ]);
  return Boolean(vet && grant);
}
