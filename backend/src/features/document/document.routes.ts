import { Router } from "express";
import { container } from "tsyringe";
import upload from "../../config/multer.js";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { DocumentController } from "./document.controller.js";

const router = Router();
const documentController = container.resolve(DocumentController);

router.use(authenticate, authorizeRoles("OWNER", "VETERINARIAN"));

/**
 * Uploads a document for a specific pet.
 * @route POST /api/documents/pet/:petId
 */
router.post("/pet/:petId", upload.single("file"), documentController.upload);

/**
 * Retrieves all documents associated with a specific pet.
 * @route GET /api/documents/pet/:petId
 */
router.get("/pet/:petId", documentController.findByPet);

/**
 * Retrieves a private download URL for a specific document.
 * @route GET /api/documents/:documentId/download
 */
router.get("/:documentId/download", documentController.download);

/**
 * Removes a document by its ID.
 * @route DELETE /api/documents/:documentId
 */
router.delete("/:documentId", documentController.remove);

export default router;
