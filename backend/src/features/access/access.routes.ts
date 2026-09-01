import { Router } from "express";
import { container } from "tsyringe";
import { AccessController } from "./access.controller.js";
import authenticate from "../../middleware/auth.middleware.js";
import { grantAccessSchema, revokeAccessSchema } from "./access.schema.js";
import { validateRequest } from "../../middleware/validate.middleware.js";

const router = Router();

const accessController = container.resolve(AccessController);

/**
 * Grants access to a pet for a specific user.
 * @route POST api/pets/:petId/access
 * @param petId the ID of the pet for which access is being granted.
 */
router.post(
  "/:petId/access",
  authenticate,
  validateRequest(grantAccessSchema),
  accessController.grant,
);

/**
 * Revokes access to a pet for a specific user.
 * @route DELETE api/pets/:petId/access
 * @param id the ID of the pet for which access is being revoked.
 */
router.delete(
  "/:petId/access",
  authenticate,
  validateRequest(revokeAccessSchema),
  accessController.revoke,
);
