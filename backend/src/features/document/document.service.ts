import { inject, injectable } from "tsyringe";
import { Types } from "mongoose";
import { PetModel } from "../pet/pet.model.js";
import type { Roles } from "../user/user.types.js";
import {
  type CloudinaryResourceType,
  UploadService,
} from "../../lib/upload.service.js";
import { PetDocumentModel } from "./document.model.js";

type RequestUser = { userId: string; role: Roles };

const httpError = (status: number, message: string) =>
  Object.assign(new Error(message), { status });

@injectable()
export class DocumentService {
  constructor(@inject(UploadService) private uploadService: UploadService) {}

  /**
   * Asserts that the user has access to the specified pet. Throws an error if the user does not have access.
   * @param petId the ID of the pet to check access for
   * @param user the user making the request, containing their userId and role
   */
  private async assertPetAccess(petId: string, user: RequestUser) {
    if (!Types.ObjectId.isValid(petId)) throw httpError(400, "Invalid pet ID");

    const pet = await PetModel.findById(petId).select("userId").lean();
    if (!pet) throw httpError(404, "Pet not found");

    if (user.role === "OWNER" && pet.userId.toString() !== user.userId) {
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
   * Uploads a document for a specific pet, ensuring the user has access to the pet and handling file upload to Cloudinary.
   * @param petId the ID of the pet to associate the document with
   * @param file the file to be uploaded, provided by Multer
   * @param user the user making the request, containing their userId and role
   * @returns the created PetDocument object containing metadata about the uploaded document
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
    if (
      !("image video raw".split(" ") as CloudinaryResourceType[]).includes(
        resourceType,
      )
    ) {
      throw new Error("Cloudinary returned an unsupported resource type");
    }

    try {
      return await PetDocumentModel.create({
        petId: new Types.ObjectId(petId),
        userId: new Types.ObjectId(user.userId),
        publicId: result.public_id,
        fileName: file.originalname,
        mimeType: file.mimetype,
        resourceType,
        format: result.format,
      });
    } catch (error) {
      await this.uploadService.deleteFileByPublicId(
        result.public_id,
        resourceType,
      );
      throw error;
    }
  }

  /**
   * Finds all documents associated with a specific pet.
   * @param petId the ID of the pet to find documents for
   * @param user the user making the request, containing their userId and role
   * @returns a list of PetDocument objects
   */
  async findByPet(petId: string, user: RequestUser) {
    await this.assertPetAccess(petId, user);
    return PetDocumentModel.find({ petId })
      .sort({ createdAt: -1 })
      .populate("userId", "firstName lastName role")
      .lean();
  }

  /**
   * Retrieves a private download URL for a specific document, ensuring the user has access to the associated pet.
   * @param documentId the ID of the document to retrieve the download URL for
   * @param user the user making the request, containing their userId and role
   * @returns the file name, MIME type, download URL, and expiration time for the document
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
   * Removes a document by its ID, ensuring the user has access to the associated pet and is the uploader of the document.
   * @param documentId the ID of the document to be removed
   * @param user the user making the request, containing their userId and role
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
  }
}
