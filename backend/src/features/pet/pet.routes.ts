import { Router } from "express";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { PetController } from "./pet.controller.js";
import {
  NewPetDtoSchema,
  petQuerySchema,
  UpdatePetDtoSchema,
} from "./pet.schema.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import upload from "../../config/multer.js";

const router = Router();
const petController = container.resolve(PetController);

/**
 * Retrieves all pets associated with the authenticated user.
 * @route GET api/pets
 */
router.get(
  "/",
  authenticate,
  authorizeRoles("OWNER"),
  petController.findAllByUserId,
);

/**
 * Creates a new pet for the authenticated user.
 * @route POST api/pets
 */
router.post(
  "/",
  authenticate,
  upload.single("photo"), // Handle file upload for pet photo
  authorizeRoles("OWNER"),
  validateRequest(NewPetDtoSchema),
  petController.create,
);

/**
 * Searches pets for a specific owner.
 * @route GET api/pets/search
 */
router.get(
  "/search",
  authenticate,
  authorizeRoles("OWNER"),
  validateRequest(petQuerySchema, "query"),
  petController.search,
);

/**
 * Retrieves all pets that have been shared with the authenticated user.
 * @route GET api/pets/shared
 */
router.get(
  "/shared",
  authenticate,
  authorizeRoles("VETERINARIAN"),
  validateRequest(petQuerySchema, "query"),
  petController.findSharedByUserId,
);

/**
 * Finds a pet by its ID and ensures that the requester is the owner of the pet.
 * @route GET api/pets/:petId
 * @param petId the ID of the pet to be retrieved.
 */
router.get(
  "/:petId",
  authenticate,
  authorizeRoles("OWNER", "VETERINARIAN"),
  petController.findByIdAccessibleBy,
);

/**
 * Updates an existing pet's information.
 * @route PATCH api/pets/:petId
 * @param petId the ID of the pet to be updated.
 */
router.patch(
  "/:petId",
  authenticate,
  upload.single("photo"), // Handle file upload for pet photo
  authorizeRoles("OWNER"),
  validateRequest(UpdatePetDtoSchema),
  petController.update,
);

/**
 * Deletes a pet from the system.
 * @route DELETE api/pets/:petId
 * @param petId the ID of the pet to be deleted.
 */
router.delete(
  "/:petId",
  authenticate,
  authorizeRoles("OWNER"),
  petController.remove,
);

export default router;
