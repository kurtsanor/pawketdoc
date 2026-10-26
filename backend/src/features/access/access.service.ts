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
import { PetModel } from "../pet/pet.model.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import {
  auditAction,
  AuditActor,
  writeAuditLog,
} from "../audit-log/audit-log.helper.js";

@injectable()
export class AccessService {
  constructor(
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  /**
   * Grants access to a pet for a specific user.
   * @param payload the details of the access grant, including the requester ID, the user ID to grant access to, and the pet ID.
   * @returns the newly created Access document.
   */
  async grant(payload: GrantAccessDto, actor: AuditActor): Promise<Access> {
    const pet = await PetModel.findById(payload.petId);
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
    const recipient = await VetModel.findById(payload.toGrantUserId)
      .select("firstName lastName email clinicName")
      .lean();

    // Create a new Access document with the provided details and return it.
    const access = await AccessModel.findOneAndUpdate(
      { petId: payload.petId, userId: payload.toGrantUserId },
      {
        $set: {
          status: "active",
        },
        $unset: { revokedAt: 1 },
      },
      { upsert: true, new: true, runValidators: true },
    );
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("GRANT_ACCESS"),
      "Access",
      access!._id.toString(),
      {
        petId: payload.petId,
        userId: payload.toGrantUserId,
        sharedBy: { userId: actor.userId, role: actor.role },
        sharedWith: {
          userId: payload.toGrantUserId,
        },
      },
    );
    return access!;
  }

  /**
   * Revokes access to a pet for a specific user.
   * @param payload the details of the access revocation, including the requester ID, the user ID to revoke access from, and the pet ID.
   * @returns void
   */
  async revoke(payload: RevokeAccessDto, actor: AuditActor): Promise<void> {
    const pet = await PetModel.findById(payload.petId);
    if (!pet) {
      throw new Error("Pet not found");
    }

    if (pet.userId.toString() !== payload.requesterId) {
      throw new Error("User is not the owner of the pet");
    }

    // Update the Access document to set its status to "revoked" and record the revocation time.
    const access = await AccessModel.findOneAndUpdate(
      {
        userId: payload.toRevokeUserId,
        petId: payload.petId,
        status: "active",
      },
      {
        $set: {
          status: "revoked",
          revokedAt: new Date(),
        },
      },
      { new: true, runValidators: true },
    );
    if (!access) {
      throw httpError(404, "Active access grant not found");
    }
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("REVOKE_ACCESS"),
      "Access",
      access?._id.toString(),
      {
        petId: payload.petId,
        userId: payload.toRevokeUserId,
        revokedBy: { userId: actor.userId, role: actor.role },
      },
    );
  }

  /**
   * Retrieves all active access records for a specific pet.
   * Populates the userId field to include user details.
   * @param petId the ID of the pet for which to retrieve access records.
   * @returns a list of active Access documents associated with the specified pet.
   */
  async findAllWithAccess(payload: FindAccessDto): Promise<Access[]> {
    const pet = await PetModel.findById(payload.petId);
    if (!pet) {
      throw new Error("Pet not found");
    }

    if (pet.userId.toString() !== payload.requesterId) {
      throw new Error("User is not the owner of the pet");
    }

    return await AccessModel.find({ petId: payload.petId, status: "active" })
      .populate("userId", "firstName lastName clinicName")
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

  /**
   * Deletes all access records associated with a specific pet ID.
   * @param petId the ID of the pet for which to delete access records.
   * @returns void
   */
  async deleteAllByPetId(petId: string): Promise<void> {
    await AccessModel.deleteMany({ petId });
  }
}
