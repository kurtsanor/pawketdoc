import { NextFunction, Request, Response, Router } from "express";
import { container } from "tsyringe";
import { AppointmentController } from "./appointment.controller.js";
import authenticate from "../../middleware/auth.middleware.js";
import { z } from "zod";
import { createAppointmentSchema } from "./appointment.schema.js";

const router = Router();
const appointmentController = container.resolve(AppointmentController);

const validateCreateAppointment = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = createAppointmentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: z.treeifyError(result.error),
    });
  }

  req.body = result.data;
  next();
};

/**
 * Retrieves all appointments associated with a specific pet ID.
 * @route GET api/appointments/pets/:petId
 */
router.get("/pets/:petId", authenticate, appointmentController.findAllByPetId);

/**
 * Creates a new appointment.
 * @route POST api/appointments
 */
router.post( "/", authenticate, validateCreateAppointment, appointmentController.create, );

export default router;
