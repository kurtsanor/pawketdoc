import { Router } from "express";
import { AuthController } from "./auth.controller.js";
import { container } from "tsyringe";
import {
  validateMultipartRequest,
  validateRequest,
} from "../../middleware/validate.middleware.js";
import { loginSchema, registerSchema } from "./auth.schema.js";
import upload from "../../config/multer.js";
import authenticate from "../../middleware/auth.middleware.js";

const router = Router();

// Automatically inject dependencies into the AuthController using tsyringe
const authController = container.resolve(AuthController);

// Register endpoint
router.post(
  "/register",
  upload.array("files"), // Handle file uploads for registration
  validateMultipartRequest(registerSchema),
  authController.register,
);

router.post("/login", validateRequest(loginSchema), authController.login);

router.get("/me", authenticate, authController.me);

export default router;
