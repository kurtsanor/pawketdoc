import { injectable } from "tsyringe";
import { AppointmentModel } from "./appointment.model.js";
import { Appointment, CreateAppointmentDto } from "./appointment.types.js";

@injectable()
export class AppointmentService {
  constructor() {}

  /**
   * Creates a new appointment in the database based on the provided payload.
   * @param payload the data transfer object containing the details of the appointment to be created.
   * @returns the newly created appointment document.
   */
  async create(payload: CreateAppointmentDto): Promise<Appointment> {
    const { petId, date, time, ...rest } = payload;
    const dateTime = new Date(`${date}T${time}`);

    const appointment = new AppointmentModel({
      petId,
      dateTime,
      ...rest,
    });

    return await appointment.save();
  }

  /**
   * Retrieves all appointments associated with a specific pet ID from the database.
   * @param petId the unique identifier of the pet for which to retrieve appointments.
   * @returns the list of appointments associated with the specified pet ID.
   */
  async findAllByPetId(petId: string): Promise<Appointment[]> {
    return await AppointmentModel.find({ petId });
  }
}
