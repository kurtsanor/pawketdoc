import { Router } from "express";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { ExportController } from "./export.controller.js";

const router = Router();
const exportController = container.resolve(ExportController);

router.use(authenticate, authorizeRoles("OWNER"));

/**
 * Downloads all pets and their records for the authenticated owner.
 * @route GET /api/exports/pets
 */
router.get("/pets", exportController.exportPetData);

export default router;
