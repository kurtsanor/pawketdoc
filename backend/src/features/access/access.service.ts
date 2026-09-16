import { delay, inject, injectable } from "tsyringe";
import { PetService } from "../pet/pet.service.js";
import {
  Access,
  FindAccessDto,
  GrantAccessDto,
  RevokeAccessDto,
} from "./access.types.js";
import { AccessModel } from "./access.model.js";
import { VetModel } from "../user/user.model.js";
import { httpError } from "../sharing/sharing.policy.js";

@injectable()
export class AccessService {
  constructor(
    @inject(delay(() => PetService)) private petService: PetService,
  ) {}

  /**
   * Grants access to a pet for a specific user.
   * @param payload the details of the access grant, including the requester ID, the user ID to grant access to, and the pet ID.
   * @returns the newly created Access document.
   */
  async grant(payload: GrantAccessDto): Promise<Access> {
    const pet = await this.petService.findById(payload.petId);
    if (!pet) {
      throw new Error("Pet not found");
    }

    if (pet.userId.toString() !== payload.requesterId) {
      throw new Error("User is not the owner of the pet");
    }

    const vet = await VetModel.exists({
      _id: payload.toGrantUserId,
      isVerified: true,
      enabled: true,
    });
    if (!vet) {
      throw httpError(400, "Select an enabled, verified veterinarian");
    }

    // Create a new Access document with the provided details and return it.
    return AccessModel.findOneAndUpdate(
      { petId: payload.petId, userId: payload.toGrantUserId },
      {
        $set: {
          status: "active",
        },
        $unset: { revokedAt: 1 },
      },
      { upsert: true, new: true, runValidators: true },
    );
  }

  /**
   * Revokes access to a pet for a specific user.
   * @param payload the details of the access revocation, including the requester ID, the user ID to revoke access from, and the pet ID.
   * @returns void
   */
  async revoke(payload: RevokeAccessDto): Promise<void> {
    const pet = await this.petService.findById(payload.petId);
    if (!pet) {
      throw new Error("Pet not found");
    }

    if (pet.userId.toString() !== payload.requesterId) {
      throw new Error("User is not the owner of the pet");
    }

    // Update the Access document to set its status to "revoked" and record the revocation time.
    await AccessModel.findOneAndUpdate(
      { userId: payload.toRevokeUserId, petId: payload.petId },
      { status: "revoked", revokedAt: new Date() },
    );
  }

  /**
   * Retrieves all active access records for a specific pet.
   * Populates the userId field to include user details.
   * @param petId the ID of the pet for which to retrieve access records.
   * @returns a list of active Access documents associated with the specified pet.
   */
  async findAllWithAccess(payload: FindAccessDto): Promise<Access[]> {
    const pet = await this.petService.findById(payload.petId);
    if (!pet) {
      throw new Error("Pet not found");
    }

    if (pet.userId.toString() !== payload.requesterId) {
      throw new Error("User is not the owner of the pet");
    }

    return await AccessModel.find({ petId: payload.petId, status: "active" })
      .populate("userId", "firstName lastName clinicName location email")
      .lean();
  }

  /**
   * Checks if a specific user has active access to a specific pet.
   * @param userId the ID of the user to check access for.
   * @param petId the ID of the pet to check access for.
   * @returns true if the user has active access to the pet, false otherwise.
   */
  async existsByUserIdAndPetId(
    userId: string,
    petId: string,
  ): Promise<boolean> {
    const access = await AccessModel.findOne({
      userId,
      petId,
      status: "active",
    }).lean();
    return !!access;
  }
}
