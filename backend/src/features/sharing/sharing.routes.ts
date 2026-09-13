import { Router } from "express";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { SharingController } from "./sharing.controller.js";
import {
  sharingPetParamsSchema,
  sharingAccessParamsSchema,
  sharingTokenParamsSchema,
  searchVerifiedVetsSchema,
} from "./sharing.schema.js";

const router = Router();
const sharingController = container.resolve(SharingController);

router.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  res.set("Referrer-Policy", "no-referrer");
  next();
});

// Temporary bearer link; can be read without signing in.
router.get("/links/:token", validateRequest(sharingTokenParamsSchema, "params", 410), sharingController.findByToken);

router.use(authenticate, authorizeRoles("OWNER"));
router.get("/vets", validateRequest(searchVerifiedVetsSchema, "query"), sharingController.searchVerifiedVets);
router.post("/pets/:petId/links", validateRequest(sharingPetParamsSchema, "params"), sharingController.createLink);
router.get("/pets/:petId/access", validateRequest(sharingPetParamsSchema, "params"), sharingController.findAllWithAccess);
router.put("/pets/:petId/access/:vetId", validateRequest(sharingAccessParamsSchema, "params"), sharingController.grant);
router.delete("/pets/:petId/access/:vetId", validateRequest(sharingAccessParamsSchema, "params"), sharingController.revoke);

export default router;
