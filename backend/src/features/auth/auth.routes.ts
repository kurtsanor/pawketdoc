import { Router } from "express";
import { AuthController } from "./auth.controller.js";
import { container } from "tsyringe";
import {
  validateMultipartRequest,
  validateRequest,
} from "../../middleware/validate.middleware.js";
import {
  loginSchema,
  registerSchema,
  resendVerificationSchema,
  setupAccountSchema,
  verifyEmailSchema,
} from "./auth.schema.js";
import upload from "../../config/multer.js";
import authenticate from "../../middleware/auth.middleware.js";

const router = Router();

// Automatically inject dependencies into the AuthController using tsyringe
const authController = container.resolve(AuthController);

/**
 * Register endpoint for new users.
 * @route POST api/auth/register
 */
router.post(
  "/register",
  upload.array("files"), // Handle file uploads for registration
  validateMultipartRequest(registerSchema),
  authController.register,
);

/**
 * Login endpoint for existing users.
 * @route POST api/auth/login
 */
router.post("/login", validateRequest(loginSchema), authController.login);
router.post(
  "/verify-email",
  validateRequest(verifyEmailSchema),
  authController.verifyEmail,
);
router.post(
  "/resend-verification",
  validateRequest(resendVerificationSchema),
  authController.resendVerification,
);
router.post(
  "/setup-account",
  validateRequest(setupAccountSchema),
  authController.setupAccount,
);

router.post("/logout", authenticate, authController.logout);

/**
 * Fetches the currently authenticated user's details.
 * @route GET api/auth/me
 */
router.get("/me", authenticate, authController.me);

export default router;
