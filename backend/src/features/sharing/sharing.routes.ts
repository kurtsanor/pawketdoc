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
import { validateRecordQuery } from "../record/record.routes.js";

const router = Router();
const sharingController = container.resolve(SharingController);

router.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  res.set("Referrer-Policy", "no-referrer");
  next();
});

router.get(
  "/vets",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(searchVerifiedVetsSchema, "query"),
  sharingController.searchVerifiedVets,
);

// Temporary bearer link; can be read without signing in.
router.get(
  "/:token",
  validateRequest(sharingTokenParamsSchema, "params", 410),
  sharingController.findPetByToken,
);

router.get(
  "/:token/records",
  validateRecordQuery,
  sharingController.findRecordsByToken,
);

router.get(
  "/:token/records/:recordId",
  sharingController.findRecordByIdAndToken,
);

router.get(
  "/:token/records/:recordId/attachments/:attachmentId",
  sharingController.findRecordAttachmentByIdAndToken,
);

router.get("/:token/documents/", sharingController.findDocumentsByToken);

router.get(
  "/:token/documents/:documentId",
  sharingController.findDocumentDownloadUrlByIdAndToken,
);

router.post(
  "/pets/:petId",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(sharingPetParamsSchema, "params"),
  sharingController.createLink,
);

router.get(
  "/pets/:petId/access",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(sharingPetParamsSchema, "params"),
  sharingController.findAllWithAccess,
);
router.put(
  "/pets/:petId/access/:vetId",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(sharingAccessParamsSchema, "params"),
  sharingController.grant,
);
router.delete(
  "/pets/:petId/access/:vetId",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(sharingAccessParamsSchema, "params"),
  sharingController.revoke,
);

export default router;
