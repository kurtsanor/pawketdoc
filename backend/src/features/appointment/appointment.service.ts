import { inject, injectable } from "tsyringe";
import { AppointmentModel } from "./appointment.model.js";
import { Appointment, CreateAppointmentDto } from "./appointment.types.js";
import { PetService } from "../pet/pet.service.js";
import { Types } from "mongoose";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import {
  auditAction,
  AuditActor,
  writeAuditLog,
} from "../audit-log/audit-log.helper.js";

@injectable()
export class AppointmentService {
  constructor(
    @inject(PetService) private petService: PetService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  /**
   * Creates a new appointment in the database based on the provided payload.
   * @param payload the data transfer object containing the details of the appointment to be created.
   * @returns the newly created appointment document.
   */
  async create(
    payload: CreateAppointmentDto,
    actor: AuditActor,
  ): Promise<Appointment> {
    const { petId, date, time, ...rest } = payload;
    // Appointment dates and times are entered in the application's Philippine
    // timezone. Include the offset so parsing does not depend on the server timezone.
    const dateTime = new Date(`${date}T${time}:00+08:00`);

    // Check pet ownership
    const pet = await this.petService.findById(petId);
    if (!pet) {
      throw new Error("Pet not found");
    }
    if (pet.userId.toString() !== actor.userId) {
      throw new Error(
        "Forbidden: You do not have permission to create an appointment for this pet",
      );
    }

    const appointment = new AppointmentModel({
      petId,
      dateTime,
      ...rest,
    });

    const savedAppointment = await appointment.save();
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("CREATE"),
      "Appointment",
      savedAppointment._id.toString(),
      {
        petId: savedAppointment.petId.toString(),
        dateTime: savedAppointment.dateTime,
      },
    );
    return savedAppointment;
  }

  /**
   * Retrieves all appointments associated with a specific pet ID from the database.
   * @param petId the unique identifier of the pet for which to retrieve appointments.
   * @param requesterId the unique identifier of the user making the request.
   * @returns the list of appointments associated with the specified pet ID.
   */
  async findAllByPetId(
    petId: string,
    requesterId: string,
  ): Promise<Appointment[]> {
    const pet = await this.petService.findById(petId);

    if (!pet) {
      throw new Error("Pet not found");
    }

    if (pet.userId.toString() !== requesterId) {
      throw new Error(
        "Forbidden: You do not have permission to access this pet's appointments",
      );
    }

    return await AppointmentModel.find({ petId });
  }

  /**
   * Retrieves all incoming appointments for a specific user ID from the database.
   * @param userId the unique identifier of the user for whom to retrieve incoming appointments.
   * @returns the list of incoming appointments associated with the specified user ID.
   */
  async findIncomingByUserId(userId: string): Promise<
    (Pick<Appointment, "_id" | "title" | "dateTime"> & {
      pet: { _id: string; name: string; photoUrl: string };
    })[]
  > {
    return await AppointmentModel.aggregate([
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
          dateTime: { $gte: new Date() },
        },
      },
      {
        $sort: { dateTime: -1 },
      },
      {
        $project: {
          _id: 1,
          title: 1,
          dateTime: 1,
          pet: {
            _id: 1,
            name: 1,
            photoUrl: 1,
          },
        },
      },
    ]);
  }
}
