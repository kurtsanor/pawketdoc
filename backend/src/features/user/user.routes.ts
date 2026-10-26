import { Router } from "express";
import { UserController } from "./user.controller.js";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { searchVerifiedVetsSchema } from "../sharing/sharing.schema.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import {
  createUserSchema,
  userQuerySchema,
  updateMyProfileSchema,
} from "./user.schema.js";

const router = Router();

// Automatically inject dependencies into the UserController using tsyringe
const userController = container.resolve(UserController);

/**
 * Retrieves a paginated list of users based on the provided page and limit query parameters.
 * @route GET api/users?page={page}&limit={limit}
 */
router.get(
  "/",
  authenticate,
  authorizeRoles("ADMIN"),
  validateRequest(userQuerySchema, "query"),
  userController.findPaginatedUsers,
);

router.post(
  "/",
  authenticate,
  authorizeRoles("ADMIN"),
  validateRequest(createUserSchema, "body"),
  userController.createByAdmin,
);

router.get(
  "/vets",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(searchVerifiedVetsSchema, "query"),
  userController.findVerifiedVets,
);

/**
 * Edits the authenticated owner's profile.
 * @route PATCH api/users/me
 */
router.patch(
  "/me",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(updateMyProfileSchema, "body"),
  userController.updateMyProfile,
);

/**
 * Deletes the authenticated user's account without deleting related records.
 * @route DELETE api/users/me
 */
router.delete(
  "/me",
  authenticate,
  authorizeRoles("OWNER"),
  userController.deleteMyAccount,
);

/**
 * Verifies a user account.
 * @route POST api/users/:id/verify
 * @param id the ID of the user to verify.
 */
router.post(
  "/:id/verify",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.verify,
);

/**
 * Rejects a user account.
 * @route POST api/users/:id/reject
 * @param id the ID of the user to reject.
 */
router.post(
  "/:id/reject",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.reject,
);

/**
 * Enables a user account.
 * @route POST api/users/:id/enable
 * @param id the ID of the user to enable.
 */
router.post(
  "/:id/enable",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.enable,
);

/**
 * Disables a user account.
 * @route POST api/users/:id/disable
 * @param id the ID of the user to disable.
 */
router.post(
  "/:id/disable",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.disable,
);

/**
 * Fetches all unverified users.
 * @route GET api/users/unverified
 */
router.get(
  "/unverified",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.findAllUnverified,
);

/**
 * Fetches a user by ID along with their registration attachments.
 * @route GET api/users/:id/attachments
 * @param id the ID of the user to fetch.
 */
router.get(
  "/:id/attachments",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.findByIdWithAttachments,
);

export default router;
