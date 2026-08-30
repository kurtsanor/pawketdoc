import { Router } from "express";
import { container } from "tsyringe";
import upload from "../../config/multer.js";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { DocumentController } from "./document.controller.js";

const router = Router();
const documentController = container.resolve(DocumentController);

router.use(authenticate, authorizeRoles("OWNER", "VETERINARIAN"));
router.post("/pet/:petId", upload.single("file"), documentController.upload);
router.get("/pet/:petId", documentController.findByPet);
router.get("/:documentId/download", documentController.download);
router.delete("/:documentId", documentController.remove);

export default router;
