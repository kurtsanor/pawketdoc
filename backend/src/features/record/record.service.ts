import { inject, injectable } from "tsyringe";
import { QueryFilter, Types } from "mongoose";
import { OwnerModel, UserModel } from "../user/user.model.js";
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
import { hasVetAccess } from "../sharing/sharing.policy.js";
import { AccessService } from "../access/access.service.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import { auditAction, writeAuditLog } from "../audit-log/audit-log.helper.js";
import { VaccineService } from "../vaccines/vaccine.service.js";

type RequestUser = { userId: string; role: Roles };

const httpError = (status: number, message: string) =>
  Object.assign(new Error(message), { status });

const auditValuesEqual = (left: unknown, right: unknown) => {
  if (left instanceof Date || right instanceof Date) {
    return (
      left instanceof Date &&
      right instanceof Date &&
      left.getTime() === right.getTime()
    );
  }

  if (left instanceof Types.ObjectId || right instanceof Types.ObjectId) {
    return left?.toString() === right?.toString();
  }

  return JSON.stringify(left) === JSON.stringify(right);
};

@injectable()
export class RecordService {
  constructor(
    @inject(UploadService) private uploadService: UploadService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
    @inject(VaccineService) private vaccineService: VaccineService,
  ) {}

  /**
   * Ensures that the provided recordId is a valid MongoDB ObjectId.
   * If the recordId is invalid, it throws an HTTP 400 error.
   * @param recordId the ID of the record to validate
   */
  private assertRecordId(recordId: string) {
    if (!Types.ObjectId.isValid(recordId)) {
      throw httpError(400, "Invalid record ID");
    }
  }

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
   * Creates a new record for a pet.
   * It first checks if the user has access to the pet,
   * and then creates the record in the database.
   * @param payload the data for the new record, including petId, type, title, recordDate, notes, and any additional fields specific to the record type
   * @param user the user making the request, including their userId and role
   * @returns the newly created record
   */
  async create(payload: CreateRecordDto, user: RequestUser) {
    await this.assertPetAccess(payload.petId, user);

    let requestedVaccine;
    if (payload.type === "Vaccination") {
      const pet = await PetModel.findById(payload.petId)
        .select("species")
        .lean();
      if (!pet) throw httpError(404, "Pet not found");
      if (payload.newVaccine) {
        requestedVaccine = await this.vaccineService.prepareRequest(
          payload.newVaccine, pet.species, String(payload.vaccineName), String(payload.manufacturer), user,
        );
      } else {
        await this.vaccineService.assertSelection(pet.species, String(payload.vaccineName), String(payload.manufacturer));
      }
    }

    const recordPayload = { ...payload };
    delete recordPayload.newVaccine;
    const record = await RecordModel.create({ ...recordPayload, userId: new Types.ObjectId(user.userId) });
    await this.syncPetWeight(record.petId);
    if (requestedVaccine) {
      try {
        requestedVaccine.requestRecordId = record._id as Types.ObjectId;
        await requestedVaccine.save();
      } catch (error) {
        await requestedVaccine.deleteOne();
        await RecordModel.deleteOne({ _id: record._id });
        throw error;
      }
    }

    await writeAuditLog(
      this.auditLogService,
      user,
      auditAction("CREATE"),
      "Record",
      record._id.toString(),
      {
        recordType: record.type,
        petId: record.petId.toString(),
      },
    );
    return record;
  }

  /**
   * Deletes a record by its ID.
   * It first checks if the record exists and if the user has permission to delete it.
   * @param recordId the ID of the record to delete
   * @param user the user making the request, including their userId and role
   */
  async delete(recordId: string, user: RequestUser) {
    const record = await RecordModel.findById(recordId);

    if (!record) {
      throw httpError(404, "Record not found");
    }

    if (record.userId.toString() !== user.userId) {
      throw httpError(403, "You do not have permission to delete this record");
    }

    await this.assertPetAccess(record.petId.toString(), user);

    await RecordModel.deleteOne({ _id: recordId });
    await writeAuditLog(
      this.auditLogService,
      user,
      auditAction("DELETE"),
      "Record",
      recordId,
      {
        recordType: record.type,
        petId: record.petId.toString(),
      },
    );
  }

  /**
   * Deletes all records associated with a specific user ID.
   * @param userId the ID of the user for which to delete records
   * @returns void
   */
  async deleteAllByUserId(userId: string) {
    await RecordModel.deleteMany({ userId: new Types.ObjectId(userId) });
  }

  /**
   * Finds records for a specific pet,
   * applying optional filters such as record type, creator, date range, and search terms.
   * It also handles pagination and sorting of the results.
   * @param petId the ID of the pet for which to find records
   * @param filters the filters to apply when searching for records, including type, createdBy, fromDate, toDate, search, page, limit, and sortOrder
   * @param user the user making the request, including their userId and role
   * @returns the records matching the filters, along with pagination information
   */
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
        .populate("userId", "firstName lastName role isVerified")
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

  /**
   * Finds records for a specific pet without checking if the user has access to the pet.
   * (For sharing purposes)
   * @param petId the ID of the pet for which to find records
   * @param filters the filters to apply when searching for records, including type, createdBy, fromDate, toDate, search, page, limit, and sortOrder
   * @returns the records matching the filters, along with pagination information
   */
  async findByPetWithoutOwnershipCheck(petId: string, filters: RecordFilters) {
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
        .select("-attachments.publicId -attachments.resourceType -attachments.format -__v")
        .sort({ recordDate: filters.sortOrder === "asc" ? 1 : -1 })
        .skip(skip)
        .limit(filters.limit)
        .populate("userId", "firstName lastName role")
        .lean(),
      RecordModel.countDocuments(query),
    ]);

    // Privacy: this list is used for shared views, so hide the owner's own name.
    for (const record of records as any[]) {
      if (record.userId?.role === "OWNER") {
        record.userId.firstName = "Pet";
        record.userId.lastName = "owner";
      }
    }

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

  /**
   * Finds all records for a specific user.
   * @param userId the ID of the user for which to find records
   * @param filters the filters to apply when searching for records, including type, createdBy, fromDate, toDate, search, page, limit, and sortOrder
   * @returns the records matching the filters, along with pagination information
   */
  async findAllByUserId(userId: string, filters: RecordFilters) {
    const query: QueryFilter<BaseRecord> = { userId };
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
        .populate("petId", "name photoUrl")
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

  /**
   * Asserts that the user is the creator of the record.
   * @param recordUserId the ID of the user who created the record
   * @param user the user making the request
   */
  private assertRecordCreator(recordUserId: Types.ObjectId, user: RequestUser) {
    if (recordUserId.toString() !== user.userId) {
      throw httpError(403, "Only the record creator can modify this record");
    }
  }

  /**
   * Finds a record by its ID.
   * @param recordId the ID of the record to find
   * @param user the user making the request, including their userId and role
   * @returns the record if found, otherwise throws an error
   */
  async findById(recordId: string, user: RequestUser) {
    this.assertRecordId(recordId);

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    const isCreator = record.userId.toString() === user.userId;
    let canModify = false;

    if (isCreator) {
      try {
        await this.assertPetAccess(record.petId.toString(), user);
        canModify = true;
      } catch (error) {
        const status = (error as { status?: number }).status;
        if (status !== 403 && status !== 404) throw error;
      }
    } else {
      await this.assertPetAccess(record.petId.toString(), user);
    }

    await record.populate("userId", "firstName lastName role isVerified");
    return {
      ...record.toObject(),
      permissions: { canEdit: canModify, canDelete: canModify },
    };
  }

  /**
   * Finds a record by its ID for sharing purposes, without checking if the user has access to the pet.
   * @param recordId the ID of the record to find
   * @returns the record if found, otherwise throws an error
   */
  async findByIdForSharing(recordId: string) {
    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    return record.populate("userId", "firstName lastName role isVerified");
  }

  /**
   * Updates a record with the given recordId using the provided payload.
   * @param recordId the ID of the record to update
   * @param payload the data to update the record with, including any fields specific to the record type
   * @param user the user making the request, including their userId and role
   * @returns the updated record if successful, otherwise throws an error
   */
  async update(recordId: string, payload: UpdateRecordDto, user: RequestUser) {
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
    const changedKeys = Object.keys(update).filter(
      (key) => !auditValuesEqual(record.get(key), update[key]),
    );
    if (validated.data.type === "Vaccination") {
      const previous = record.toObject() as unknown as Record<string, unknown>;
      if (
        validated.data.vaccineName !== previous.vaccineName ||
        validated.data.manufacturer !== previous.manufacturer
      ) {
        const pet = await PetModel.findById(record.petId)
          .select("species")
          .lean();
        if (!pet) throw httpError(404, "Pet not found");
        await this.vaccineService.assertSelection(
          pet.species,
          validated.data.vaccineName,
          validated.data.manufacturer,
        );
      }
    }
    record.set(update);
    const updatedRecord = await record.save();
    await this.syncPetWeight(updatedRecord.petId);
    if (changedKeys.length > 0) {
      await writeAuditLog(
        this.auditLogService,
        user,
        auditAction("UPDATE"),
        "Record",
        recordId,
        {
          recordType: record.type,
          petId: record.petId.toString(),
          changedFields: changedKeys,
        }
      );
    }
    return updatedRecord;
  }

  /**
   * Adds attachments to a record.
   * @param recordId the ID of the record to add attachments to
   * @param files the files to upload
   * @param user the user making the request, including their userId and role
   * @returns the updated record if successful, otherwise throws an error
   */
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

      await writeAuditLog(
        this.auditLogService,
        user,
        auditAction("UPDATE"),
        "Record",
        record._id.toString(),
        {
          changeType: "ATTACHMENTS_ADDED",
          petId: record.petId.toString(),
          attachmentCount: attachments.length,
        },
      );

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

  /**
   * Gets the download URL for an attachment.
   * @param recordId the ID of the record containing the attachment
   * @param attachmentId the ID of the attachment
   * @param user the user making the request, including their userId and role
   * @returns the download URL and related information if successful, otherwise throws an error
   */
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

  async getAttachmentDownloadUrlForSharing(
    recordId: string,
    attachmentId: string,
  ) {}

  /**
   * Removes an attachment from a record.
   * @param recordId the ID of the record from which to remove the attachment
   * @param attachmentId the ID of the attachment to remove
   * @param user the user making the request, including their userId and role
   * @returns a promise that resolves when the attachment is removed
   */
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

    await writeAuditLog(
      this.auditLogService,
      user,
      auditAction("UPDATE"),
      "Record",
      record._id.toString(),
      {
        changeType: "ATTACHMENT_REMOVED",
        petId: record.petId.toString(),
        attachmentCount: 1,
      },
    );
  }

  /**
   * Removes a record by its ID.
   * @param recordId the ID of the record to remove
   * @param user the user making the request, including their userId and role
   */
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
    await writeAuditLog(
      this.auditLogService,
      user,
      auditAction("DELETE"),
      "Record",
      recordId,
      {
        recordType: record.type,
        petId: record.petId.toString(),
      },
    );
  }

  /**
   * Finds the most recent records for a given owner.
   * @param ownerId the ID of the owner
   * @param limit the maximum number of records to return
   * @returns a promise that resolves to the list of recent records
   */
  async findRecentsByOwnerId(ownerId: string, limit = 3) {
    return await RecordModel.aggregate([
      // Find pets belonging to this owner
      {
        $lookup: {
          from: "pets", // Select from the "pets" collection
          localField: "petId", // Use the "petId" field in the Record Model
          foreignField: "_id", // Match it with the "_id" field in the Pet Model
          as: "pet", // Store the result in a field called "pet"
        },
      },
      // Turn pet array into an object
      {
        $unwind: "$pet",
      },
      // Only records whose pet belongs to this owner
      {
        $match: {
          "pet.userId": new Types.ObjectId(ownerId),
        },
      },
      // Most recent first
      {
        $sort: { recordDate: -1 },
      },
      {
        $limit: limit,
      },
      {
        $project: {
          _id: 1, // 1 = include, 0 = exclude
          title: 1,
          type: 1,
          recordDate: 1,
          pet: {
            _id: 1,
            name: 1,
            photoUrl: 1,
          },
        },
      },
    ]);
  }

  /**
   * Retrieves the count of records for a specific user, filtered by record type and a next due date that is greater than the specified date.
   * @param userId the ID of the user for whom to count records
   * @param type the type of records to count (e.g., "VACCINATION", "CHECKUP", etc.)
   * @param nextDueDate the date to compare against the next due date of the records; only records with a next due date greater than this value will be counted
   * @returns the count of records matching the specified criteria
   */
  async countByTypeAndNextDueDateGreaterThan(
    userId: string,
    type: string,
    nextDueDate: Date,
  ): Promise<number> {
    const result = await RecordModel.aggregate([
      {
        $lookup: {
          from: "pets",
          localField: "petId",
          foreignField: "_id",
          as: "pet",
        },
      },
      {
        $unwind: "$pet",
      },
      {
        $match: {
          "pet.userId": new Types.ObjectId(userId),
          type: type,
          nextDueDate: { $gt: nextDueDate },
        },
      },
      {
        $count: "dueSoonCount",
      },
    ]);
    return result[0]?.dueSoonCount ?? 0;
  }

  private async syncPetWeight(petId: Types.ObjectId): Promise<void> {
    const latestRecord = await RecordModel.findOne({ petId })
      .sort({ recordDate: -1, createdAt: -1 });

    // Keep the current pet weight if no records remain.
    if (!latestRecord) {
      return;
    }

    await PetModel.updateOne(
      { _id: petId },
      {
        $set: {
          weight: latestRecord.weight,
          weightUpdatedAt: latestRecord.recordDate,
        },
      }
    );
  }

  /**
   * Deletes all records associated with a specific pet.
   * @param petId the ID of the pet whose records are to be deleted
   * @returns the result of the delete operation, including the number of records deleted
   */
  /**
   * Checks whether any record of the pet was written by a veterinarian.
   * Such records document professional services and must be kept.
   * @param petId the ID of the pet
   */
  async hasVetAuthoredRecords(petId: string): Promise<boolean> {
    const authorIds = await RecordModel.distinct("userId", { petId });
    if (authorIds.length === 0) return false;
    const vet = await UserModel.exists({
      _id: { $in: authorIds },
      role: "VETERINARIAN",
    });
    return Boolean(vet);
  }

  /**
   * Used when an owner deletes a pet that has veterinarian-written records.
   * Deletes every record NOT written by a veterinarian (and its stored files),
   * and returns the id of a placeholder account that takes over the pet, so the
   * veterinarian records are kept but no longer linked to the owner.
   * @param petId the ID of the pet being deleted
   */
  async retainVetAuthoredRecords(petId: string): Promise<string> {
    const records = await RecordModel.find({ petId })
      .select("userId attachments")
      .lean();
    const authorIds = [...new Set(records.map((r) => String(r.userId)))];
    const vets = await UserModel.find({
      _id: { $in: authorIds },
      role: "VETERINARIAN",
    })
      .select("_id")
      .lean();
    const vetIds = new Set(vets.map((v) => String(v._id)));

    for (const record of records) {
      if (vetIds.has(String(record.userId))) continue;
      for (const attachment of record.attachments ?? []) {
        try {
          await this.uploadService.deleteFileByPublicId(
            attachment.publicId,
            attachment.resourceType as CloudinaryResourceType,
          );
        } catch (error) {
          console.error("Failed to delete record attachment file", error);
        }
      }
      await RecordModel.deleteOne({ _id: record._id });
    }

    const holder = await OwnerModel.findOneAndUpdate(
      { email: "retained-records@pawketdoc.invalid" },
      {
        $setOnInsert: {
          email: "retained-records@pawketdoc.invalid",
          firstName: "Retained",
          lastName: "Records",
          location: "N/A",
          enabled: false,
        },
      },
      { upsert: true, new: true },
    );
    return holder!._id.toString();
  }

  async deleteAllByPetId(petId: string) {
    if (!Types.ObjectId.isValid(petId)) {
      throw httpError(400, "Invalid pet ID");
    }

    // Delete the stored files first so they are not orphaned in cloud storage.
    const records = await RecordModel.find({ petId }).select("attachments").lean();
    for (const record of records) {
      for (const attachment of record.attachments ?? []) {
        try {
          await this.uploadService.deleteFileByPublicId(
            attachment.publicId,
            attachment.resourceType as CloudinaryResourceType,
          );
        } catch (error) {
          console.error("Failed to delete record attachment file", error);
        }
      }
    }

    return RecordModel.deleteMany({ petId });
  }
}
