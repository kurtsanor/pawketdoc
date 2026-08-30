import { inject, injectable } from "tsyringe";
import { QueryFilter, Types } from "mongoose";
import { PetModel } from "../pet/pet.model.js";
import type { Roles } from "../user/user.types.js";
import {
  type CloudinaryResourceType,
  UploadService,
} from "../../lib/upload.service.js";
import { RecordModel } from "./record.model.js";
import type {
  BaseRecord,
  CreateRecordDto,
  RecordFilters,
  UpdateRecordDto,
} from "./record.types.js";
import { createRecordSchema } from "./record.schema.js";

type RequestUser = { userId: string; role: Roles };

const httpError = (status: number, message: string) =>
  Object.assign(new Error(message), { status });

@injectable()
export class RecordService {
  constructor(@inject(UploadService) private uploadService: UploadService) {}

  private assertRecordId(recordId: string) {
    if (!Types.ObjectId.isValid(recordId)) {
      throw httpError(400, "Invalid record ID");
    }
  }

  private async assertPetAccess(petId: string, user: RequestUser) {
    if (!Types.ObjectId.isValid(petId)) throw httpError(400, "Invalid pet ID");

    const pet = await PetModel.findById(petId).select("userId").lean();
    if (!pet) throw httpError(404, "Pet not found");

    if (user.role === "OWNER" && pet.userId.toString() !== user.userId) {
      throw httpError(403, "You do not have access to this pet");
    }
  }

  async create(payload: CreateRecordDto, user: RequestUser) {
    await this.assertPetAccess(payload.petId, user);

    return RecordModel.create({
      ...payload,
      userId: new Types.ObjectId(user.userId),
    });
  }

  async findByPet(petId: string, filters: RecordFilters, user: RequestUser) {
    await this.assertPetAccess(petId, user);

    const query: QueryFilter<BaseRecord> = { petId };
    if (filters.type) query.type = filters.type;
    if (filters.createdBy) query.userId = filters.createdBy;
    if (filters.fromDate || filters.toDate) {
      query.recordDate = {
        ...(filters.fromDate ? { $gte: filters.fromDate } : {}),
        ...(filters.toDate ? { $lte: filters.toDate } : {}),
      };
    }
    if (filters.search) {
      const search = filters.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { notes: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (filters.page - 1) * filters.limit;
    const [records, total] = await Promise.all([
      RecordModel.find(query)
        .sort({ recordDate: filters.sortOrder === "asc" ? 1 : -1 })
        .skip(skip)
        .limit(filters.limit)
        .populate("userId", "firstName lastName role")
        .lean(),
      RecordModel.countDocuments(query),
    ]);

    return {
      records,
      pagination: {
        page: filters.page,
        limit: filters.limit,
        total,
        pages: Math.ceil(total / filters.limit),
      },
    };
  }

  private assertRecordCreator(recordUserId: Types.ObjectId, user: RequestUser) {
    if (recordUserId.toString() !== user.userId) {
      throw httpError(403, "Only the record creator can modify this record");
    }
  }

  async findById(recordId: string, user: RequestUser) {
    this.assertRecordId(recordId);

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    return record.populate("userId", "firstName lastName role");
  }

  async update(
    recordId: string,
    payload: UpdateRecordDto,
    user: RequestUser,
  ) {
    this.assertRecordId(recordId);

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    this.assertRecordCreator(record.userId, user);

    const candidate = {
      ...record.toObject(),
      ...payload,
      petId: record.petId.toString(),
      type: record.type,
    };
    const validated = createRecordSchema.safeParse(candidate);
    if (!validated.success) {
      throw httpError(400, "Update is invalid for this record type");
    }

    const invalidField = Object.keys(payload).find(
      (key) => !Object.hasOwn(validated.data, key),
    );
    if (invalidField) {
      throw httpError(
        400,
        `Field '${invalidField}' is not valid for a ${record.type} record`,
      );
    }

    const update = Object.fromEntries(
      Object.keys(payload).map((key) => [
        key,
        validated.data[key as keyof typeof validated.data],
      ]),
    );
    record.set(update);
    return record.save();
  }

  async addAttachments(
    recordId: string,
    files: Express.Multer.File[],
    user: RequestUser,
  ) {
    this.assertRecordId(recordId);
    if (files.length === 0) throw httpError(400, "No files were provided");

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    this.assertRecordCreator(record.userId, user);

    const uploaded: Array<{
      publicId: string;
      resourceType: CloudinaryResourceType;
    }> = [];

    try {
      const attachments = [];
      for (const file of files) {
        const result = await this.uploadService.uploadFile(
          file.buffer,
          "pawketdoc/record_attachments",
        );
        const resourceType = result.resource_type as CloudinaryResourceType;
        if (!(["image", "video", "raw"] as const).includes(resourceType)) {
          throw new Error("Cloudinary returned an unsupported resource type");
        }

        uploaded.push({ publicId: result.public_id, resourceType });
        attachments.push({
          publicId: result.public_id,
          fileName: file.originalname,
          mimeType: file.mimetype,
          resourceType,
          format: result.format,
        });
      }

      record.attachments.push(...attachments);
      await record.save();
      return record;
    } catch (error) {
      await Promise.allSettled(
        uploaded.map(({ publicId, resourceType }) =>
          this.uploadService.deleteFileByPublicId(publicId, resourceType),
        ),
      );
      throw error;
    }
  }

  async getAttachmentDownloadUrl(
    recordId: string,
    attachmentId: string,
    user: RequestUser,
  ) {
    this.assertRecordId(recordId);
    if (!Types.ObjectId.isValid(attachmentId)) {
      throw httpError(400, "Invalid attachment ID");
    }

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    const attachment = record.attachments.find(
      (item) => item._id?.toString() === attachmentId,
    );
    if (!attachment) throw httpError(404, "Attachment not found");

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

  async removeAttachment(
    recordId: string,
    attachmentId: string,
    user: RequestUser,
  ) {
    this.assertRecordId(recordId);
    if (!Types.ObjectId.isValid(attachmentId)) {
      throw httpError(400, "Invalid attachment ID");
    }

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    this.assertRecordCreator(record.userId, user);

    const attachmentIndex = record.attachments.findIndex(
      (item) => item._id?.toString() === attachmentId,
    );
    if (attachmentIndex === -1) throw httpError(404, "Attachment not found");

    const attachment = record.attachments[attachmentIndex]!;
    await this.uploadService.deleteFileByPublicId(
      attachment.publicId,
      attachment.resourceType as CloudinaryResourceType,
    );
    record.attachments.splice(attachmentIndex, 1);
    await record.save();
  }

  async remove(recordId: string, user: RequestUser) {
    this.assertRecordId(recordId);

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    this.assertRecordCreator(record.userId, user);

    await Promise.all(
      record.attachments.map((attachment) =>
        this.uploadService.deleteFileByPublicId(
          attachment.publicId,
          attachment.resourceType as CloudinaryResourceType,
        ),
      ),
    );
    await record.deleteOne();
  }
}
