import { Router } from "express";
import { container } from "tsyringe";
import { VetController } from "./vet.controller.js";
import authenticate from "../../middleware/auth.middleware.js";
import requireRole from "../../middleware/requireRole.middleware.js";
import checkVetAccess from "../../middleware/checkVetAccess.middleware.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { addRecordSchema } from "./vet.schema.js";

const router = Router();
const vetController = container.resolve(VetController);

router.use(authenticate, requireRole("VETERINARIAN"));

router.get("/pets", vetController.getSharedPets);
router.get("/pets/search", vetController.searchSharedPets);
router.get("/pets/:petId/records", checkVetAccess, vetController.getRecords);
router.post(
  "/pets/:petId/records",
  checkVetAccess,
  validateRequest(addRecordSchema),
  vetController.addRecord,
);

export default router;