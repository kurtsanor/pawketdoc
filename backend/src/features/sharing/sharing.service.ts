import { inject, injectable } from "tsyringe";
import { createHash, randomBytes } from "node:crypto";
import { ShareModel } from "./sharing.model.js";
import { assertId, assertOwner, httpError } from "./sharing.policy.js";
import { VetModel } from "../user/user.model.js";
import { VetAccessModel } from "../veterinarian/vetAccess.model.js";
import { PetModel } from "../pet/pet.model.js";
import {
  UploadService,
  type CloudinaryResourceType,
} from "../../lib/upload.service.js";
import type {
  PetSharingDto,
  VetAccessDto,
  SearchVerifiedVetsDto,
  SharingLink,
  SharedFileSource,
  SharedFile,
} from "./sharing.types.js";
import { RecordService } from "../record/record.service.js";
import { RecordFilters } from "../record/record.types.js";
import { DocumentService } from "../document/document.service.js";

const LINK_LIFETIME_MS = 15 * 60 * 1000;

/**
 * Hashes a sharing token for storage and lookup without storing the original token.
 * @param token the sharing token to hash
 * @returns the SHA-256 hash of the token
 */
const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

@injectable()
export class SharingService {
  constructor(
    @inject(UploadService) private uploadService: UploadService,
    @inject(RecordService) private recordService: RecordService,
    @inject(DocumentService) private documentService: DocumentService,
  ) {}

  /**
   * Creates a sharing link for a pet after verifying that the requester is its owner.
   * The link expires after 15 minutes, and only the token hash is stored in the database.
   * @param payload the sharing details, including petId and requesterId
   * @returns the sharing token and its expiration date
   */
  async createLink({
    petId,
    requesterId,
  }: PetSharingDto): Promise<SharingLink> {
    await assertOwner(petId, requesterId);
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + LINK_LIFETIME_MS);
    await ShareModel.create({
      tokenHash: hashToken(token),
      petId,
      ownerId: requesterId,
      expiresAt,
    });
    return { token, expiresAt };
  }

  /**
   * Retrieves a pet's full records and documents using a sharing token.
   * Checks expiration on every request, independently of MongoDB TTL cleanup,
   * and limits attachment download URLs to the remaining lifetime of the link.
   * @param token the sharing token used to access the pet's records
   * @returns the pet, records, documents, and sharing expiration date
   */
  async findPetByToken(token: string) {
    const share = await ShareModel.findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() },
    });
    if (!share) throw httpError(410, "This sharing link is invalid or expired");
    const pet = await PetModel.findOne({
      _id: share.petId,
      userId: share.ownerId,
    })
      .select("-userId")
      .lean();
    if (!pet) throw httpError(410, "This sharing link is no longer available");
    return {
      pet,
      expiresAt: share.expiresAt,
    };
  }

  /**
   * Finds a pet's records using a sharing token and optional filters.
   * Checks expiration on every request, independently of MongoDB TTL cleanup.
   * @param token the sharing token used to access the pet's records
   * @param filters the optional filters for record type and date range
   * @returns the filtered records and sharing expiration date
   */
  async findRecordsByToken(token: string, filters: RecordFilters) {
    const share = await ShareModel.findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() },
    });

    if (!share) {
      throw httpError(410, "This sharing link is invalid or expired");
    }

    const response = await this.recordService.findByPetWithoutOwnershipCheck(
      share.petId.toString(),
      filters,
    );

    return {
      paginatedRecords: response,
      expiresAt: share.expiresAt,
    };
  }

  /**
   * Finds a specific record by its ID and sharing token, ensuring the link is valid and not expired.
   * @param recordId the ID of the record to retrieve
   * @param token the sharing token used to access the pet's records
   * @returns the record details if found, otherwise throws an error if the link is invalid or expired
   */
  async findRecordByIdAndToken(recordId: string, token: string) {
    const share = await ShareModel.findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() },
    });

    if (!share) {
      throw httpError(410, "This sharing link is invalid or expired");
    }

    const record = await this.recordService.findByIdForSharing(recordId);

    if (!record) {
      throw httpError(404, "Record not found");
    }

    if (record.petId.toString() !== share.petId.toString()) {
      throw httpError(
        403,
        "Access denied. This record does not belong to the shared pet",
      );
    }

    return record;
  }

  /**
   * Finds all documents for a pet using a sharing token, ensuring the link is valid and not expired.
   * @param token the sharing token used to access the pet's documents
   * @returns the pet's documents with basic details if found, otherwise throws an error if the link is invalid or expired
   */
  async findDocumentsByToken(token: string) {
    const share = await ShareModel.findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() },
    });

    if (!share) {
      throw httpError(410, "This sharing link is invalid or expired");
    }

    return this.documentService.findAllByPetForSharing(share.petId.toString());
  }

  /**
   * Retrieves a document's download URL using its ID and a sharing token, ensuring the link is valid and not expired.
   * @param documentId the ID of the document to retrieve
   * @param token the sharing token used to access the pet's documents
   * @returns the file name, MIME type, and temporary download URL for the document if found, otherwise throws an error if the link is invalid or expired
   */
  async findDocumentDownloadUrlByIdAndToken(documentId: string, token: string) {
    const share = await ShareModel.findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() },
    });

    if (!share) {
      throw httpError(410, "This sharing link is invalid or expired");
    }

    const document = await this.documentService.findById(documentId);

    if (!document) {
      throw httpError(404, "Document not found");
    }

    if (document.petId.toString() !== share.petId.toString()) {
      throw httpError(
        403,
        "Access denied. This document does not belong to the shared pet",
      );
    }

    return {
      fileName: document.fileName,
      mimeType: document.mimeType,
      url: this.uploadService.createPrivateDownloadUrl(
        document.publicId,
        document.format,
        document.resourceType as CloudinaryResourceType,
      ),
      expiresIn: 300,
    };
  }

  /**
   * Gets a temporary download URL for a specific attachment of a shared record using the record ID, attachment ID, and sharing token.
   * @param recordId the ID of the record containing the attachment
   * @param attachmentId the ID of the attachment to retrieve
   * @param token the sharing token used to access the pet's records
   * @returns the file name, MIME type, and temporary download URL for the attachment if found, otherwise throws an error if the link is invalid or expired
   */
  async findRecordAttachmentByIdAndToken(
    recordId: string,
    attachmentId: string,
    token: string,
  ) {
    const share = await ShareModel.findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() },
    });

    const record = await this.recordService.findByIdForSharing(recordId);

    if (record.petId.toString() !== share?.petId.toString()) {
      throw httpError(
        403,
        "Access denied. This record does not belong to the shared pet",
      );
    }

    const attachment = record.attachments.find(
      (att) => att._id?.toString() === attachmentId,
    );

    if (!attachment) {
      throw httpError(404, "Attachment not found");
    }

    const resourceType = attachment.resourceType as CloudinaryResourceType;
    return {
      fileName: attachment.fileName,
      mimeType: attachment.mimeType,
      url: this.uploadService.createPrivateDownloadUrl(
        attachment.publicId,
        attachment.format,
        resourceType,
      ),
      expiresIn: 300,
    };
  }

  /**
   * Creates a temporary download URL for a shared attachment or document.
   * @param item the stored file details used to generate the download URL
   * @param expiresInSeconds the remaining lifetime of the sharing link in seconds
   * @returns the file name and temporary download URL
   */
  private createSharedFile(
    item: SharedFileSource,
    expiresInSeconds: number,
  ): SharedFile {
    return {
      fileName: item.fileName,
      url: this.uploadService.createPrivateDownloadUrl(
        item.publicId,
        item.format,
        item.resourceType as CloudinaryResourceType,
        expiresInSeconds,
      ),
    };
  }

  /**
   * Searches enabled, verified veterinarians by name, clinic, or location.
   * Treats search terms as literal text and returns up to 30 matching veterinarians.
   * @param query the search criteria, including the search text q
   * @returns the matching veterinarians with their public directory details
   */
  async searchVerifiedVets({ q }: SearchVerifiedVetsDto) {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const words = escaped.split(/\s+/).filter(Boolean);
    return VetModel.find({
      enabled: true,
      isVerified: true,
      ...(words.length
        ? {
            $and: words.map((word) => ({
              $or: ["firstName", "lastName", "clinicName", "location"].map(
                (field) => ({ [field]: { $regex: word, $options: "i" } }),
              ),
            })),
          }
        : {}),
    })
      .select("firstName lastName clinicName location isVerified")
      .sort({ lastName: 1, _id: 1 })
      .limit(30)
      .lean();
  }

  /**
   * Retrieves all active access grants for a pet after verifying its owner.
   * Populates the veterinarian details for each grant.
   * @param payload the access lookup details, including petId and requesterId
   * @returns the active access grants with veterinarian details
   */
  async findAllWithAccess({ petId, requesterId }: PetSharingDto) {
    await assertOwner(petId, requesterId);
    return VetAccessModel.find({ petId, status: "active" })
      .populate("vetId", "firstName lastName clinicName isVerified")
      .lean();
  }

  /**
   * Grants an enabled, verified veterinarian access to a pet after verifying its owner.
   * Creates a new access grant or restores a previously revoked grant.
   * @param payload the access grant details, including petId, vetId, and requesterId
   * @returns the active access grant
   */
  async grant({ petId, vetId, requesterId }: VetAccessDto) {
    await assertOwner(petId, requesterId);
    assertId(vetId);
    const vet = await VetModel.exists({
      _id: vetId,
      isVerified: true,
      enabled: true,
    });
    if (!vet) {
      throw httpError(400, "Select an enabled, verified veterinarian");
    }
    return VetAccessModel.findOneAndUpdate(
      { petId, vetId },
      {
        $set: {
          grantedBy: requesterId,
          status: "active",
          grantedAt: new Date(),
        },
        $unset: { revokedAt: 1 },
      },
      { upsert: true, new: true, runValidators: true },
    );
  }

  /**
   * Revokes a veterinarian's access to a pet after verifying its owner.
   * Sets the access status to revoked and records the revocation time.
   * @param payload the revocation details, including petId, vetId, and requesterId
   * @returns a promise that resolves when the access revocation is complete
   */
  async revoke({ petId, vetId, requesterId }: VetAccessDto): Promise<void> {
    await assertOwner(petId, requesterId);
    assertId(vetId);
    await VetAccessModel.updateOne(
      { petId, vetId },
      { $set: { status: "revoked", revokedAt: new Date() } },
    );
  }
}
