import { injectable } from "tsyringe";
import { QueryFilter, Types } from "mongoose";
import { PetModel } from "../pet/pet.model.js";
import type { Roles } from "../user/user.types.js";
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

  async remove(recordId: string, user: RequestUser) {
    this.assertRecordId(recordId);

    const record = await RecordModel.findById(recordId);
    if (!record) throw httpError(404, "Record not found");

    await this.assertPetAccess(record.petId.toString(), user);
    this.assertRecordCreator(record.userId, user);
    await record.deleteOne();
  }
}
