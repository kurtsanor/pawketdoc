import { Router } from "express";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { VaccineController } from "./vaccine.controller.js";

const router = Router();
const controller = container.resolve(VaccineController);

/**
 * Retrieves active vaccines and manufacturers for the requested species.
 * @route GET api/vaccines
 */
router.get("/", authenticate, controller.findAvailable);

export default router;
