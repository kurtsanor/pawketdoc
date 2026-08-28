import { Router } from "express";
import { UserController } from "./user.controller.js";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";

const router = Router();

// Automatically inject dependencies into the UserController using tsyringe
const userController = container.resolve(UserController);

router.post(
  "/:id/verify",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.verify,
);

router.post(
  "/:id/reject",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.reject,
);

router.post(
  "/:id/enable",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.enable,
);

router.get(
  "/unverified",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.findAllUnverified,
);

router.get(
  "/:id/attachments",
  authenticate,
  authorizeRoles("ADMIN"),
  userController.findByIdWithAttachments,
);

export default router;
