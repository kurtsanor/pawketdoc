import { Router } from "express";
import { AuthController } from "./auth.controller.js";
import { container } from "tsyringe";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { registerSchema } from "./auth.schema.js";

const router = Router();

// Automatically inject dependencies into the AuthController using tsyringe
const authController = container.resolve(AuthController);

// Register endpoint
router.post(
  "/register",
  validateRequest(registerSchema),
  authController.register,
);

export default router;
