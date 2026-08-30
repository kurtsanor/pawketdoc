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

  private async assertPetAccess(petId: string, user: RequestUser) {
    if (!Types.ObjectId.isValid(petId)) throw httpError(400, "Invalid pet ID");

    const pet = await PetModel.findById(petId).select("userId").lean();
    if (!pet) throw httpError(404, "Pet not found");

    if (user.role === "OWNER" && pet.userId.toString() !== user.userId) {
      throw httpError(403, "You do not have access to this pet");
    }
  }

  private assertDocumentId(documentId: string) {
    if (!Types.ObjectId.isValid(documentId)) {
      throw httpError(400, "Invalid document ID");
    }
  }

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

  async findByPet(petId: string, user: RequestUser) {
    await this.assertPetAccess(petId, user);
    return PetDocumentModel.find({ petId })
      .sort({ createdAt: -1 })
      .populate("userId", "firstName lastName role")
      .lean();
  }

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

  async remove(documentId: string, user: RequestUser) {
    this.assertDocumentId(documentId);
    const document = await PetDocumentModel.findById(documentId);
    if (!document) throw httpError(404, "Document not found");

    await this.assertPetAccess(document.petId.toString(), user);
    if (document.userId.toString() !== user.userId) {
      throw httpError(403, "Only the document uploader can delete this document");
    }

    await this.uploadService.deleteFileByPublicId(
      document.publicId,
      document.resourceType,
    );
    await document.deleteOne();
  }
}
