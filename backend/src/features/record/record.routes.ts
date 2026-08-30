import { Router } from "express";
import type { NextFunction, Request, Response } from "express";
import { container } from "tsyringe";
import { z } from "zod";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import upload from "../../config/multer.js";
import { RecordController } from "./record.controller.js";
import {
  createRecordSchema,
  recordQuerySchema,
  updateRecordSchema,
} from "./record.schema.js";

const router = Router();
const recordController = container.resolve(RecordController);

const validateRecordQuery = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = recordQuerySchema.safeParse(req.query);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: z.treeifyError(result.error),
    });
  }
  req.query = result.data as any;
  next();
};

router.use(authenticate, authorizeRoles("OWNER", "VETERINARIAN"));
router.post("/", validateRequest(createRecordSchema), recordController.create);
router.get(
  "/pet/:petId",
  validateRecordQuery,
  recordController.findByPet,
);
router.get("/:recordId", recordController.findById);
router.post(
  "/:recordId/attachments",
  upload.array("files", 5),
  recordController.addAttachments,
);
router.get(
  "/:recordId/attachments/:attachmentId",
  recordController.getAttachment,
);
router.delete(
  "/:recordId/attachments/:attachmentId",
  recordController.removeAttachment,
);
router.patch(
  "/:recordId",
  validateRequest(updateRecordSchema),
  recordController.update,
);
router.delete("/:recordId", recordController.remove);

export default router;
