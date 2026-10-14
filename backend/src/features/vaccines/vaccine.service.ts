import { inject, injectable } from "tsyringe";
import { Types } from "mongoose";
import { VaccineModel } from "./vaccine.model.js";
import {
  requestVaccineSchema,
  processVaccineRequestSchema,
} from "./vaccine.schema.js";
import { ManufacturerModel } from "./manufacturer/manufacturer.model.js";
import { RecordModel } from "../record/record.model.js";
import { PetModel } from "../pet/pet.model.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import {
  auditAction,
  writeAuditLog,
  type AuditActor,
} from "../audit-log/audit-log.helper.js";
import type {
  CreateVaccineDto,
  UpdateVaccineDto,
  VaccineSpecies,
} from "./vaccine.types.js";

const httpError = (status: number, message: string) =>
  Object.assign(new Error(message), { status });

@injectable()
export class VaccineService {
  constructor(
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  async findAvailable(species: VaccineSpecies) {
    return VaccineModel.find({
      species,
      isActive: true,
      approvalStatus: { $ne: "PENDING" },
    })
      .select("vaccineName species manufacturerIds isVerified")
      .populate({
        path: "manufacturerIds",
        match: { isActive: true },
        select: "manufacturerName isVerified",
      })
      .sort({ vaccineName: 1 })
      .lean();
  }

  /**
   * Retrieves every vaccine, including inactive ones, for the admin catalog.
   * Each vaccine includes how many vaccination records already use it.
   * @returns the vaccines with their manufacturers and record counts
   */
  async findAll() {
    const vaccines = await VaccineModel.find({
      approvalStatus: { $ne: "PENDING" },
    })
      .populate({
        path: "manufacturerIds",
        select: "manufacturerName isActive isVerified",
      })
      .sort({ species: 1, vaccineName: 1 })
      .lean();

    const usage = await RecordModel.aggregate([
      { $match: { type: "Vaccination" } },
      {
        $lookup: {
          from: PetModel.collection.name,
          localField: "petId",
          foreignField: "_id",
          as: "pet",
        },
      },
      { $unwind: "$pet" },
      {
        $group: {
          _id: { vaccineName: "$vaccineName", species: "$pet.species" },
          total: { $sum: 1 },
        },
      },
    ]);
    const recordCounts = new Map<string, number>(
      usage.map((item) => [
        `${item._id.species}:${item._id.vaccineName}`,
        item.total,
      ]),
    );

    return vaccines.map((vaccine) => ({
      ...vaccine,
      recordCount:
        recordCounts.get(`${vaccine.species}:${vaccine.vaccineName}`) ?? 0,
    }));
  }

  /**
   * Retrieves the active manufacturers an admin can assign to a vaccine.
   * @returns the active manufacturers sorted by name
   */
  async findManufacturers() {
    return ManufacturerModel.find({ isActive: true })
      .select("manufacturerName isVerified")
      .sort({ manufacturerName: 1 })
      .lean();
  }

  /**
   * Creates a new vaccine for the vaccine catalog.
   * @param payload the vaccine details
   * @param actor the admin creating the vaccine
   * @returns the newly created vaccine
   */
  async create(payload: CreateVaccineDto, actor: AuditActor) {
    await this.assertUniqueVaccine(payload.vaccineName, payload.species);
    await this.assertActiveManufacturers(payload.manufacturerIds);

    const vaccine = await VaccineModel.create({
      ...payload,
      manufacturerIds: payload.manufacturerIds.map(
        (id) => new Types.ObjectId(id),
      ),
    });
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("CREATE"),
      "Vaccine",
      vaccine._id.toString(),
      { newValues: vaccine.toObject() },
    );
    return vaccine;
  }

  /**
   * Updates a vaccine. The name and species of a vaccine that is already used
   * in vaccination records cannot be changed, so it must be deactivated instead.
   * @param vaccineId the ID of the vaccine to update
   * @param payload the fields to update
   * @param actor the admin updating the vaccine
   * @returns the updated vaccine
   */
  async update(
    vaccineId: string,
    payload: UpdateVaccineDto,
    actor: AuditActor,
  ) {
    const vaccine = await VaccineModel.findById(vaccineId);
    if (!vaccine) throw httpError(404, "Vaccine not found");
    if (vaccine.approvalStatus === "PENDING")
      throw httpError(409, "Process the pending request first");

    const previous = vaccine.toObject() as unknown as Record<string, unknown>;
    const changedKeys = (Object.keys(payload) as (keyof UpdateVaccineDto)[])
      .filter((key) => payload[key] !== undefined)
      .filter(
        (key) => JSON.stringify(previous[key]) !== JSON.stringify(payload[key]),
      );
    if (changedKeys.length === 0) return vaccine;

    const nextName = payload.vaccineName ?? vaccine.vaccineName;
    const nextSpecies = payload.species ?? vaccine.species;
    if (nextName !== vaccine.vaccineName || nextSpecies !== vaccine.species) {
      const recordCount = await this.countRecords(
        vaccine.vaccineName,
        vaccine.species,
      );
      if (recordCount > 0) {
        throw httpError(
          409,
          "This vaccine is already used in vaccination records. Deactivate it instead of changing its name or species",
        );
      }
      await this.assertUniqueVaccine(nextName, nextSpecies, vaccine._id);
    }
    if (payload.manufacturerIds) {
      await this.assertActiveManufacturers(payload.manufacturerIds);
    }

    const previousValues = Object.fromEntries(
      changedKeys.map((key) => [key, previous[key]]),
    );
    vaccine.set({
      ...payload,
      ...(payload.manufacturerIds
        ? {
            manufacturerIds: payload.manufacturerIds.map(
              (id) => new Types.ObjectId(id),
            ),
          }
        : {}),
    });
    const updatedVaccine = await vaccine.save();

    const isStatusChange =
      changedKeys.length === 1 && changedKeys[0] === "isActive";
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction(
        isStatusChange
          ? updatedVaccine.isActive
            ? "ENABLE"
            : "DISABLE"
          : "UPDATE",
      ),
      "Vaccine",
      vaccineId,
      {
        previousValues,
        newValues: Object.fromEntries(
          changedKeys.map((key) => [key, updatedVaccine.get(key)]),
        ),
      },
    );
    return updatedVaccine;
  }

  /**
   * Ensures no other vaccine has the same name for the same species, ignoring letter case.
   * @param vaccineName the vaccine name to check
   * @param species the species the vaccine applies to
   * @param excludeId the vaccine to ignore, used when editing
   */
  private async assertUniqueVaccine(
    vaccineName: string,
    species: VaccineSpecies,
    excludeId?: Types.ObjectId,
  ) {
    const duplicate = await VaccineModel.exists({
      vaccineName,
      species,
      approvalStatus: { $ne: "PENDING" },
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    }).collation({ locale: "en", strength: 2 });
    if (duplicate) {
      throw httpError(
        409,
        "A vaccine with this name already exists for this species",
      );
    }
  }

  /**
   * Ensures every selected manufacturer exists and is active.
   * @param manufacturerIds the manufacturer IDs to check
   */
  private async assertActiveManufacturers(manufacturerIds: string[]) {
    const count = await ManufacturerModel.countDocuments({
      _id: { $in: manufacturerIds },
      isActive: true,
    });
    if (count !== manufacturerIds.length) {
      throw httpError(400, "Select only active manufacturers");
    }
  }

  /**
   * Counts the vaccination records of pets of the given species that use a vaccine name.
   * @param vaccineName the vaccine name stored on the records
   * @param species the species of the pets
   * @returns the number of matching vaccination records
   */
  private async countRecords(vaccineName: string, species: VaccineSpecies) {
    const result = await RecordModel.aggregate([
      { $match: { type: "Vaccination", vaccineName } },
      {
        $lookup: {
          from: PetModel.collection.name,
          localField: "petId",
          foreignField: "_id",
          as: "pet",
        },
      },
      { $match: { "pet.species": species } },
      { $count: "total" },
    ]);
    return result[0]?.total ?? 0;
  }

  async assertSelection(
    species: string,
    vaccineName: string,
    manufacturerName: string,
  ) {
    if (species !== "Dog" && species !== "Cat") {
      throw Object.assign(new Error("Species must be Dog or Cat"), {
        status: 400,
      });
    }
    const manufacturer = await ManufacturerModel.findOne({
      manufacturerName,
      isActive: true,
    });
    const vaccine =
      manufacturer &&
      (await VaccineModel.exists({
        vaccineName,
        species,
        approvalStatus: { $ne: "PENDING" },
        isActive: true,
        manufacturerIds: manufacturer._id,
      }));
    if (!vaccine) {
      throw Object.assign(
        new Error(
          "Select an active vaccine and one of its active manufacturers for this pet's species",
        ),
        { status: 400 },
      );
    }
  }

  /**
   * Validates a vaccine submitted with a vaccination record.
   * @param input the new vaccine details
   * @param species the pet species
   * @param vaccineName the vaccine name on the record
   * @param manufacturer the selected manufacturer name
   * @param actor the user submitting the request
   * @returns the pending vaccine document
   */
  async prepareRequest(
    input: unknown,
    species: string,
    vaccineName: string,
    manufacturer: string,
    actor: AuditActor,
  ) {
    if (actor.role !== "OWNER" && actor.role !== "VETERINARIAN")
      throw httpError(403, "Only owners and vets can request vaccines");
    const data = requestVaccineSchema.parse(input);
    if (data.species !== species || data.vaccineName !== vaccineName)
      throw httpError(400, "Vaccine details must match this record");
    await this.assertActiveManufacturers(data.manufacturerIds);
    await this.assertUniqueVaccine(data.vaccineName, data.species);
    const selected = await ManufacturerModel.exists({
      _id: { $in: data.manufacturerIds },
      manufacturerName: manufacturer,
      isActive: true,
    });
    if (!selected)
      throw httpError(
        400,
        "Select one of the requested vaccine's manufacturers",
      );
    return new VaccineModel({
      ...data,
      isActive: false,
      isVerified: false,
      approvalStatus: "PENDING",
      requestedAt: new Date(),
      requestedBy: actor.userId,
    });
  }

  /**
   * Retrieves pending vaccine requests for admin review.
   * @returns the requests with manufacturer and requester details
   */
  async findRequests() {
    return VaccineModel.find({ approvalStatus: "PENDING" })
      .populate({
        path: "manufacturerIds",
        select: "manufacturerName isActive isVerified",
      })
      .populate({ path: "requestedBy", select: "firstName lastName" })
      .sort({ requestedAt: 1 })
      .lean();
  }

  /**
   * Adds a reviewed vaccine request to the catalog.
   * @param vaccineId the requested vaccine ID
   * @param input the reviewed vaccine details
   * @param actor the admin processing the request
   * @returns the processed vaccine
   */
  async processRequest(vaccineId: string, input: unknown, actor: AuditActor) {
    const { decision, ...data } = processVaccineRequestSchema.parse(input);
    await this.assertActiveManufacturers(data.manufacturerIds);
    await this.assertUniqueVaccine(
      data.vaccineName,
      data.species,
      new Types.ObjectId(vaccineId),
    );
    const vaccine = await VaccineModel.findOneAndUpdate(
      { _id: vaccineId, approvalStatus: "PENDING" },
      {
        $set: {
          ...data,
          approvalStatus: "APPROVED",
          isActive: decision === "APPROVE",
          isVerified: decision === "APPROVE",
        },
      },
      { new: true, runValidators: true },
    );
    if (!vaccine) throw httpError(409, "This request is no longer pending");
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("UPDATE"),
      "Vaccine",
      vaccineId,
      { newValues: vaccine.toObject() },
    );
    return vaccine;
  }
}
