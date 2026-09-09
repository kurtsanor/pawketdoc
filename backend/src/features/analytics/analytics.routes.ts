import { Router } from "express";
import { AnalyticsController } from "./analytics.controller.js";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import requireRole from "../../middleware/requireRole.middleware.js";

const router = Router();

const analyticsController = container.resolve(AnalyticsController);

/**
 * Retrieves analytics/dashboard data for a pet owner.
 * @route GET /api/analytics/pet-owner
 */
router.get(
  "/pet-owner",
  authenticate,
  requireRole("OWNER"),
  analyticsController.getPetOwnerAnalytics,
);

export default router;
