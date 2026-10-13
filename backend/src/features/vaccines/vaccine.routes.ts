import { Router } from "express";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { VaccineController } from "./vaccine.controller.js";
import {
  processVaccineRequestSchema,
  createVaccineSchema,
  updateVaccineSchema,
  vaccineParamsSchema,
} from "./vaccine.schema.js";

const router = Router();
const controller = container.resolve(VaccineController);

/**
 * Retrieves active vaccines and manufacturers for the requested species.
 * @route GET api/vaccines
 */
router.get("/", authenticate, controller.findAvailable);

/**
 * Retrieves all vaccines, including inactive ones, for the admin.
 * @route GET api/vaccines/manage
 */
router.get(
  "/manage",
  authenticate,
  authorizeRoles("ADMIN"),
  controller.findAll,
);

/**
 * Retrieves the active manufacturers that can be assigned to a vaccine.
 * @route GET api/vaccines/manufacturers
 */
router.get(
  "/manufacturers",
  authenticate,
  authorizeRoles("ADMIN", "OWNER", "VETERINARIAN"),
  controller.findManufacturers,
);

/**
 * Creates a new vaccine.
 * @route POST api/vaccines
 */
router.post(
  "/",
  authenticate,
  authorizeRoles("ADMIN"),
  validateRequest(createVaccineSchema),
  controller.create,
);

/**
 * Updates a vaccine, including activating or deactivating it.
 * @route PATCH api/vaccines/:vaccineId
 * @param vaccineId the ID of the vaccine to update.
 */
router.patch(
  "/:vaccineId",
  authenticate,
  authorizeRoles("ADMIN"),
  validateRequest(vaccineParamsSchema, "params"),
  validateRequest(updateVaccineSchema),
  controller.update,
);

/**
 * Retrieves pending vaccine requests for the admin.
 * @route GET api/vaccines/requests
 */
router.get(
  "/requests", 
  authenticate, 
  authorizeRoles("ADMIN"), 
  controller.findRequests
);

/**
 * Adds a reviewed vaccine request to the catalog.
 * @route POST api/vaccines/requests/:vaccineId/process
 * @param vaccineId the ID of the request to process
 */
router.post(
  "/requests/:vaccineId/process",
  authenticate,
  authorizeRoles("ADMIN"),
  validateRequest(vaccineParamsSchema, "params"),
  validateRequest(processVaccineRequestSchema),
  controller.processRequest,
);

export default router;
