import { Router } from "express";
import { container } from "tsyringe";
import { AccessController } from "./access.controller.js";
import authenticate from "../../middleware/auth.middleware.js";
import { grantAccessSchema, revokeAccessSchema } from "./access.schema.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { sharingPetParamsSchema } from "../sharing/sharing.schema.js";

const router = Router();

const accessController = container.resolve(AccessController);

/**
 * Grants access to a pet for a specific user.
 * @route POST api/pets/:petId/access
 * @param petId the ID of the pet for which access is being granted.
 */
router.post(
  "/pets/:petId",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(grantAccessSchema),
  validateRequest(sharingPetParamsSchema, "params"),
  accessController.grant,
);

/**
 * Revokes access to a pet for a specific user.
 * @route DELETE api/pets/:petId/access
 * @param id the ID of the pet for which access is being revoked.
 */
router.delete(
  "/pets/:petId",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(revokeAccessSchema),
  validateRequest(sharingPetParamsSchema, "params"),
  accessController.revoke,
);

router.get(
  "/pets/:petId",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(sharingPetParamsSchema, "params"),
  accessController.findAllWithAccess,
);

export default router;
