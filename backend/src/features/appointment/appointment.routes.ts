import { Router } from "express";
import { container } from "tsyringe";
import { AppointmentController } from "./appointment.controller.js";
import authenticate from "../../middleware/auth.middleware.js";

const router = Router();
const appointmentController = container.resolve(AppointmentController);

/**
 * Retrieves all appointments associated with a specific pet ID.
 * @route GET api/appointments/pets/:petId
 */
router.get("/pets/:petId", authenticate, appointmentController.findAllByPetId);

/**
 * Creates a new appointment.
 * @route POST api/appointments
 */
router.post("/", authenticate, appointmentController.create);

export default router;
