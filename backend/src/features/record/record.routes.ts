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

export const validateRecordQuery = (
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
  req.validatedQuery = result.data as any;
  next();
};

router.use(authenticate, authorizeRoles("OWNER", "VETERINARIAN"));

/**
 * Retrieves all records associated with the authenticated user.
 * @route GET /api/records/me
 */
router.get("/", validateRecordQuery, recordController.findAllByUserId);

/**
 * Creates a new record for a pet.
 * @route POST /api/records
 */
router.post("/", validateRequest(createRecordSchema), recordController.create);

/**
 * Deletes a specific record by its ID.
 * @route DELETE /api/records/:recordId
 */
router.delete("/:recordId", recordController.delete);

/**
 * Retrieves records for a specific pet, applying optional filters such as record type, creator, date range, and search terms.
 * @route GET /api/records/pets/:petId
 */
router.get("/pets/:petId", validateRecordQuery, recordController.findByPet);

/**
 * Retrieves a specific record by its ID.
 * @route GET /api/records/:recordId
 */
router.get("/:recordId", recordController.findById);

/**
 * Adds attachments to a specific record by its ID.
 * @route POST /api/records/:recordId/attachments
 */
router.post(
  "/:recordId/attachments",
  upload.array("files", 5),
  recordController.addAttachments,
);

/**
 * Retrieves the download URL for a specific attachment of a record by its ID.
 * @route GET /api/records/:recordId/attachments/:attachmentId
 */
router.get(
  "/:recordId/attachments/:attachmentId",
  recordController.getAttachment,
);

/**
 * Removes a specific attachment from a record by its ID.
 * @route DELETE /api/records/:recordId/attachments/:attachmentId
 */
router.delete(
  "/:recordId/attachments/:attachmentId",
  recordController.removeAttachment,
);

/**
 * Updates a specific record by its ID with the provided payload.
 * @route PATCH /api/records/:recordId
 */
router.patch(
  "/:recordId",
  validateRequest(updateRecordSchema),
  recordController.update,
);

/**
 * Removes a specific record by its ID.
 * @route DELETE /api/records/:recordId
 */
router.delete("/:recordId", recordController.remove);

export default router;
