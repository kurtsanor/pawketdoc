import { delay, inject, injectable } from "tsyringe";
import { PetModel } from "./pet.model.js";
import {
  Pet,
  NewPetDto,
  UpdatePetDto,
  SearchPetDto,
  PaginatedPets,
  SharedPet,
  PaginatedSharedPets,
} from "./pet.types.js";
import {
  UploadService,
  type CloudinaryResourceType,
} from "../../lib/upload.service.js";
import { Types } from "mongoose";
import { AccessService } from "../access/access.service.js";
import { AccessModel } from "../access/access.model.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import {
  auditAction,
  AuditActor,
  writeAuditLog,
} from "../audit-log/audit-log.helper.js";
import { RecordService } from "../record/record.service.js";
import { ShareModel } from "../sharing/sharing.model.js";
import { DocumentService } from "../document/document.service.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetService {
  constructor(
    @inject(UploadService) private uploadService: UploadService,
    @inject(AccessService) private accessService: AccessService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
    @inject(RecordService) private recordService: RecordService,
    @inject(DocumentService) private documentService: DocumentService,
  ) {}

  /**
   * Creates a new pet.
   * @param payload the data for the new pet, adhering to the NewPetDto structure.
   * @returns a promise resolving to the created pet document.
   */
  async create(payload: NewPetDto, actor: AuditActor): Promise<Pet> {
    let url;

    /**
     * If a photo is provided in the payload,
     * upload it to the cloud storage and retrieve the URL.
     */
    if (payload.photo) {
      // Upload the photo and get the URL
      url = await this.uploadService.uploadFile(
        payload.photo,
        "pawketdoc/pet_profiles",
      );
    }

    const pet = await PetModel.create({
      name: payload.name,
      userId: payload.userId,
      gender: payload.gender,
      birthdate: payload.birthdate,
      species: payload.species,
      breed: payload.breed,
      photoUrl: url?.secure_url,
      photoPublicId: url?.public_id,
      photoResourceType: url?.resource_type,
      isNeutered: payload.isNeutered,
      weight: payload.weight,
      weightUpdatedAt: payload.weight !== undefined ? new Date() : undefined,
      biography: payload.biography,
    });
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("CREATE"),
      "Pet",
      pet._id.toString(),
    );
    return pet;
  }

  /**
   * Updates an existing pet's information.
   * @param petId the ID of the pet to be updated.
   * @param payload the data to update the pet with, adhering to the UpdatePetDto structure.
   * @returns the updated pet document.
   */
  async update(petId: string, payload: UpdatePetDto, actor: AuditActor) {
    if (Object.keys(payload).length === 0) {
      // Callers should handle this Error instead of relying on some default value.
      throw new Error("Nothing to update.");
    }

    /**
     * Check if the pet document exists and if the requester is the owner of the pet.
     * Avoid other owners from being able to accidentally or intentionally vandalising
     * someone's pet.
     */
    const existingPet = await this.findPetElsePanic(petId, payload.userId);

    /**
     * If a new photo is provided in the payload,
     * upload it to the cloud storage and update the pet's photoUrl.
     * Otherwise, retain the existing photoUrl.
     */
    let updatedPhoto;
    let updatedPhotoMeta: { publicId: string; resourceType: string } | undefined;
    if (payload.photo) {
      // Upload the new photo (the old one is deleted so it is not orphaned)
      const url = await this.uploadService.uploadFile(
        payload.photo,
        "pawketdoc/pet_profiles",
        existingPet.photoPublicId
          ? {
              publicId: existingPet.photoPublicId,
              resourceType: (existingPet.photoResourceType ??
                "image") as CloudinaryResourceType,
            }
          : undefined,
      );
      updatedPhoto = url.secure_url;
      updatedPhotoMeta = {
        publicId: url.public_id,
        resourceType: url.resource_type,
      };
    }

    /**
     * Merge the existing pet document with the new payload.
     * If a new photo was uploaded, update the photoUrl.
     */
    Object.assign(existingPet, payload);
    if (updatedPhoto !== undefined) {
      existingPet.photoUrl = updatedPhoto;
      existingPet.photoPublicId = updatedPhotoMeta?.publicId;
      existingPet.photoResourceType = updatedPhotoMeta?.resourceType;
    }

    /**
     * Make sure the userId isn't an updatable field to
     * prevent pets from being stolen (userId being
     * overridden) if a flaw exists.
     */
    if (Object.hasOwn(payload, "userId")) {
      delete payload.userId;
    }

    /**
     * Save the updated pet document to the database and return it.
     */
    const pet = await existingPet.save();
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("UPDATE"),
      "Pet",
      petId,
    );
    return pet;
  }

  async remove(
    petId: string,
    userId: string,
    actor: AuditActor,
    keepVetRecords = false,
  ) {
    /**
     * Check if the pet document exists and if the requester is the owner of the pet.
     * Avoid other owners from being able to accidentally or intentionally vandalising
     * someone's pet.
     */
    const petForRemoval = await this.findPetElsePanic(petId, userId);

    // Veterinarian-authored records must be kept. The owner has to agree to that first.
    const hasVetRecords = await this.recordService.hasVetAuthoredRecords(petId);
    if (hasVetRecords && !keepVetRecords) {
      throw Object.assign(
        new Error(
          "This pet has veterinarian-written records. As stated in the Privacy Policy, those records are kept when the pet is deleted. Please confirm to continue.",
        ),
        { status: 409 },
      );
    }

    await this.documentService.deleteAllByPetId(petId);

    if (petForRemoval.photoPublicId) {
      try {
        await this.uploadService.deleteFileByPublicId(
          petForRemoval.photoPublicId,
          (petForRemoval.photoResourceType ?? "image") as CloudinaryResourceType,
        );
      } catch (error) {
        console.error("Failed to delete pet photo file", error);
      }
    }

    if (hasVetRecords) {
      // Owner consented: remove the owner's data, keep the vet-written records.
      await this.accessService.deleteAllByPetId(petId);
      await ShareModel.deleteMany({ petId });
      const holderId = await this.recordService.retainVetAuthoredRecords(petId);
      petForRemoval.userId = new Types.ObjectId(holderId) as any;
      petForRemoval.name = "Deleted pet";
      petForRemoval.photoUrl = undefined;
      petForRemoval.photoPublicId = undefined;
      petForRemoval.photoResourceType = undefined;
      await petForRemoval.save();
      await writeAuditLog(
        this.auditLogService,
        actor,
        auditAction("DELETE"),
        "Pet",
        petId,
        { type: "PET_DELETION", vetRecordsRetained: true },
      );
      return {
        acknowledgement: { acknowledged: true, deletedCount: 1 } as any,
        petForRemoval,
      };
    }

    const acknowledgement = await petForRemoval.deleteOne();

    await this.accessService.deleteAllByPetId(petId);
    await ShareModel.deleteMany({ petId });
    await this.recordService.deleteAllByPetId(petId);

    if (acknowledgement.acknowledged) {
      if (acknowledgement.deletedCount > 1) {
        throw new Error(
          "Unexpected error: Deleted pets count exceeded 1. Contact the developers immediately about this error.",
        );
      } else if (acknowledgement.deletedCount == 0) {
        console.warn(
          "Unexpected result: Acknowledgement received, but did not remove anything.",
        );
      }
    } else {
      console.warn("Deletion not acknowledged.");
    }

    if (acknowledgement.acknowledged && acknowledgement.deletedCount === 1) {
      await writeAuditLog(
        this.auditLogService,
        actor,
        auditAction("DELETE"),
        "Pet",
        petId,
      );
    }
    return { acknowledgement, petForRemoval };
  }

  async search(
    parameters: SearchPetDto,
    limit: number = 3,
    page: number = 1,
    verbosity: "names" | "profile" | "full" = "full",
  ): Promise<PaginatedPets> {
    var fieldSelection;

    switch (verbosity) {
      case "full":
        fieldSelection = ""; // Select all fields
        break;
      case "names":
        fieldSelection = "userId name";
        break;
      case "profile":
        fieldSelection = "userId name gender photoUrl";
        break;
    }

    const [pets, totalItems] = await Promise.all([
      PetModel.find(parameters)
        .select(fieldSelection)
        .skip(limit * (page - 1))
        .limit(limit)
        .lean(),
      PetModel.countDocuments(parameters),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      pets,
      pagination: {
        total: totalItems,
        page: page,
        pages: totalPages,
      },
    };
  }

  /**
   * Finds a pet by its ID.
   * @param petId the ID of the pet to find
   * @returns the pet document or null if not found
   */
  async findById(petId: string): Promise<Pet | null> {
    return await PetModel.findById(petId).lean();
  }

  /**
   * Finds all pets associated with a specific user ID.
   * @param userId the ID of the user whose pets are to be retrieved
   * @returns the list of pets associated with the user or null if none are found
   */
  async findAllByUserId(userId: string): Promise<Pet[] | null> {
    return await PetModel.find({ userId }).lean();
  }

  /**
   * Finds a pet by its ID and ensures that the requester is the owner of the pet.
   * @param petId the ID of the pet to find
   * @param userId the ID of the user making the request
   * @returns the pet document if found and accessible by the user, or null if not found or not accessible by the user
   */
  async findByIdAccessibleBy(
    petId: string,
    user: { userId: string; role: string },
  ): Promise<Pet | null> {
    const pet = await PetModel.findById(petId).lean();
    if (!pet) {
      throw new Error("Pet not found.");
    }

    if (user.role === "OWNER" && pet.userId.toString() !== user.userId) {
      throw new Error("Pet not owned by the user.");
    }

    if (user.role === "VETERINARIAN") {
      const hasAccess = await this.accessService.existsByUserIdAndPetId(
        user.userId,
        petId,
      );

      if (!hasAccess) {
        throw new Error("User does not have access to this pet.");
      }
    }

    return pet;
  }

  /**
   * Counts the number of pets associated with a specific user ID.
   * @param userId the ID of the user whose pets are to be counted
   * @returns the count of pets associated with the user
   */
  async countByOwnerId(userId: string) {
    return await PetModel.countDocuments({ userId });
  }

  private async findPetElsePanic(
    petId: Types.ObjectId | string,
    requesterId?: Types.ObjectId | string,
  ) {
    if (!requesterId) {
      throw new Error("Requester's user ID is missing.");
    }

    const existingPet = await PetModel.findOne({
      _id: petId,
      userId: requesterId,
    });

    if (!existingPet) {
      throw new Error(
        "Pet document either does not exist or is not owned by the requester.",
      );
    }

    return existingPet;
  }

  /**
   * Finds all pets that have been shared with a specific user ID.
   * @param userId the ID of the user whose shared pets are to be retrieved
   * @param requesterId the ID of the user making the request
   * @returns a list of pets that have been shared with the specified user
   */
  async findSharedByUserId(
    userId: string,
    limit: number = 3,
    page: number = 1,
  ): Promise<PaginatedSharedPets> {
    const [accessList, totalItems] = await Promise.all([
      AccessModel.find({ userId, status: "active" })
        .select("petId")
        .populate({
          path: "petId",
          select: "name species breed photoUrl",
        })
        .skip(limit * (page - 1))
        .limit(limit)
        .lean(),
      AccessModel.countDocuments({ userId, status: "active" }),
    ]);
    const totalPages = Math.ceil(totalItems / limit);

    return {
      results: accessList as any as [SharedPet],
      pagination: {
        total: totalItems,
        page: page,
        pages: totalPages,
      },
    };
  }
}
