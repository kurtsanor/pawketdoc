import { inject, injectable } from "tsyringe";
import { Types } from "mongoose";
import { PetModel } from "../pet/pet.model.js";
import type { Roles } from "../user/user.types.js";
import {
  type CloudinaryResourceType,
  UploadService,
} from "../../lib/upload.service.js";
import { PetDocumentModel } from "./document.model.js";
import { hasVetAccess } from "../sharing/sharing.policy.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import { auditAction, writeAuditLog } from "../audit-log/audit-log.helper.js";

type RequestUser = { userId: string; role: Roles };

const httpError = (status: number, message: string) =>
  Object.assign(new Error(message), { status });

@injectable()
export class DocumentService {
  constructor(
    @inject(UploadService) private uploadService: UploadService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  /**
   * Checks if the user has access to the pet with the given petId.
   * @param petId the ID of the pet to check access for
   * @param user the user making the request, including their userId and role
   */
  private async assertPetAccess(petId: string, user: RequestUser) {
    if (!Types.ObjectId.isValid(petId)) throw httpError(400, "Invalid pet ID");

    const pet = await PetModel.findById(petId).select("userId").lean();
    if (!pet) throw httpError(404, "Pet not found");

    if (user.role === "OWNER" && pet.userId.toString() !== user.userId) {
      throw httpError(403, "You do not have access to this pet");
    }
    if (
      user.role === "VETERINARIAN" &&
      !(await hasVetAccess(petId, user.userId))
    ) {
      throw httpError(403, "You do not have access to this pet");
    }
  }

  /**
   * Ensures that the provided document ID is a valid MongoDB ObjectId. Throws an error if the ID is invalid.
   * @param documentId the document ID to validate
   */
  private assertDocumentId(documentId: string) {
    if (!Types.ObjectId.isValid(documentId)) {
      throw httpError(400, "Invalid document ID");
    }
  }

  /**
   * Uploads a document for a pet after checking the user's access.
   * Removes the uploaded file if saving the document fails.
   * @param petId the ID of the pet associated with the document
   * @param file the file to upload
   * @param user the user making the request, including their userId and role
   * @returns the newly created document
   */
  async upload(
    petId: string,
    file: Express.Multer.File | undefined,
    user: RequestUser,
  ) {
    if (!file) throw httpError(400, "No file was provided");
    await this.assertPetAccess(petId, user);

    const result = await this.uploadService.uploadFile(
      file.buffer,
      "pawketdoc/pet_documents",
    );
    const resourceType = result.resource_type as CloudinaryResourceType;
    if (!(["image", "video", "raw"] as const).includes(resourceType)) {
      throw new Error("Cloudinary returned an unsupported resource type");
    }

    try {
      const document = await PetDocumentModel.create({
        petId: new Types.ObjectId(petId),
        userId: new Types.ObjectId(user.userId),
        publicId: result.public_id,
        fileName: file.originalname,
        mimeType: file.mimetype,
        resourceType,
        format: result.format,
      });
      await writeAuditLog(
        this.auditLogService,
        user,
        auditAction("CREATE"),
        "Document",
        document._id.toString(),
      );
      return document;
    } catch (error) {
      await this.uploadService.deleteFileByPublicId(
        result.public_id,
        resourceType,
      );
      throw error;
    }
  }

  /**
   * Retrieves documents for a pet, sorted by creation date.
   * @param petId the ID of the pet for which to retrieve documents
   * @param user the user making the request, including their userId and role
   * @returns the pet's documents with uploader details
   */
  async findByPet(petId: string, user: RequestUser) {
    await this.assertPetAccess(petId, user);
    return PetDocumentModel.find({ petId })
      .sort({ createdAt: -1 })
      .populate("userId", "firstName lastName role")
      .lean();
  }

  /**
   * Finds all documents for a pet, sorted by creation date.
   * This method is intended for use in sharing scenarios where the pet's documents are needed without user context.
   * @param petId the ID of the pet for which to retrieve documents
   * @returns the pet's documents with basic details
   */
  async findAllByPetForSharing(petId: string) {
    if (!Types.ObjectId.isValid(petId)) {
      throw httpError(400, "Invalid pet ID");
    }

    return PetDocumentModel.find({ petId })
      .select("petId userId fileName mimeType createdAt")
      .sort({ createdAt: -1 })
      .populate("userId", "firstName lastName role")
      .lean();
  }

  /**
   * Gets a temporary download URL for a document after checking the user's access.
   * @param documentId the ID of the document to download
   * @param user the user making the request, including their userId and role
   * @returns the file details, download URL, and URL lifetime in seconds
   */
  async getDownloadUrl(documentId: string, user: RequestUser) {
    this.assertDocumentId(documentId);
    const document = await PetDocumentModel.findById(documentId);
    if (!document) throw httpError(404, "Document not found");

    await this.assertPetAccess(document.petId.toString(), user);
    return {
      fileName: document.fileName,
      mimeType: document.mimeType,
      url: this.uploadService.createPrivateDownloadUrl(
        document.publicId,
        document.format,
        document.resourceType,
      ),
      expiresIn: 300,
    };
  }

  /**
   * Retrieves a document by its ID without checking user access. (For sharing purposes)
   * @param documentId the ID of the document to retrieve
   * @returns the document if found, otherwise null
   */
  async findById(documentId: string) {
    return PetDocumentModel.findById(documentId);
  }

  /**
   * Removes a document and its stored file after verifying the uploader.
   * @param documentId the ID of the document to remove
   * @param user the user making the request, including their userId and role
   */
  async remove(documentId: string, user: RequestUser) {
    this.assertDocumentId(documentId);
    const document = await PetDocumentModel.findById(documentId);
    if (!document) throw httpError(404, "Document not found");

    await this.assertPetAccess(document.petId.toString(), user);
    if (document.userId.toString() !== user.userId) {
      throw httpError(
        403,
        "Only the document uploader can delete this document",
      );
    }

    await this.uploadService.deleteFileByPublicId(
      document.publicId,
      document.resourceType,
    );
    await document.deleteOne();
    await writeAuditLog(
      this.auditLogService,
      user,
      auditAction("DELETE"),
      "Document",
      documentId,
    );
  }

  /**
   * Deletes all documents and their stored files associated with a specific pet.
   * @param petId the ID of the pet whose documents are to be deleted
   * @returns the number of document records deleted
   */
  async deleteAllByPetId(petId: string): Promise<number> {
    if (!Types.ObjectId.isValid(petId)) {
      throw httpError(400, "Invalid pet ID");
    }

    const documents = await PetDocumentModel.find({ petId }).lean();

    for (const document of documents) {
      await this.uploadService.deleteFileByPublicId(
        document.publicId,
        document.resourceType,
      );
    }

    const result = await PetDocumentModel.deleteMany({ petId });
    return result.deletedCount;
  }
}
