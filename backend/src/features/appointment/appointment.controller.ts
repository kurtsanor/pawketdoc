import { inject, injectable } from "tsyringe";
import { AppointmentService } from "./appointment.service.js";
import { NextFunction, Request, Response } from "express";
import { CreateAppointmentDto } from "./appointment.types.js";

@injectable()
export class AppointmentController {
  constructor(
    @inject(AppointmentService) private appointmentService: AppointmentService,
  ) {}

  /**
   * Creates a new appointment.
   * @returns a JSON response with the created appointment data and a success message.
   */
  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload: CreateAppointmentDto = req.body as CreateAppointmentDto;
      const appointment = await this.appointmentService.create(
        payload,
        req.user!,
      );
      res.status(201).json({
        message: "Appointment created successfully",
        data: appointment,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves all appointments associated with a specific pet ID.
   * @returns a JSON response with the list of appointments and a success message.
   */
  findAllByPetId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { petId } = req.params as { petId: string };
      const userId = req.user?.userId as string;
      const appointments = await this.appointmentService.findAllByPetId(
        petId,
        userId,
      );
      res.status(200).json({
        message: "Appointments retrieved successfully",
        data: appointments,
      });
    } catch (error) {
      next(error);
    }
  };
}
