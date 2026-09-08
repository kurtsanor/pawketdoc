import { inject, injectable } from "tsyringe";
import { Request, Response, NextFunction } from "express";
import { PetService } from "./pet.service.js";
import { NewPetDto } from "./pet.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetController {
  constructor(@inject(PetService) private petService: PetService) {}

  /**
   * Creates a new pet for the authenticated user.
   * @returns a success message and the created pet document.
   * @throws an error if the pet creation fails, which is passed to the next middleware for handling.
   */
  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      /**
       * Build the payload for creating a new pet by merging the request body
       * with the userId extracted from the authenticated request.
       */
      const payload: NewPetDto = {
        ...req.body,
        userId: req.user?.userId as string,
        photo: req.file?.buffer as Buffer,
      };
      const response = await this.petService.create(payload);
      res
        .status(201)
        .json({ message: "Pet created successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves all pets associated with the authenticated user.
   * @returns a success message and the list of pets.
   * @throws an error if the retrieval fails, which is passed to the next middleware for handling.
   */
  findAllByUserId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.userId as string;
      const response = await this.petService.findAllByUserId(userId);
      res
        .status(200)
        .json({ message: "Pets fetched successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Finds a pet by its ID and ensures that the requester is the owner of the pet.
   * @returns a success message and the pet document if found and owned by the user.
   */
  findByIdOwnedBy = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const petId = req.params.petId as string;
      const userId = req.user?.userId as string;
      const response = await this.petService.findByIdOwnedBy(petId, userId);
      if (!response) {
        return res
          .status(404)
          .json({ message: "Pet not found or not owned by the user" });
      }
      res
        .status(200)
        .json({ message: "Pet fetched successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Updates an existing pet's information.
   * @returns a success message and the updated pet document.
   * @throws an error if the pet update fails, which is passed to the next middleware for handling.
   */
  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      /**
       * Build the payload for updating the pet by merging the request body
       * with the userId extracted from the authenticated request and the uploaded photo (if any).
       * The petId is extracted from the request parameters.
       */
      const petId = req.params.petId as string;
      const response = await this.petService.update(petId, {
        ...req.body,
        userId: req.user?.userId as string,
        photo: req.file?.buffer as Buffer,
      });
      res
        .status(200)
        .json({ message: "Pet updated successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const petId = req.params.petId as string;
      const response = await this.petService.remove(petId);
      res
        .status(200)
        .json({ message: "Pet removed successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  search = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, ...parameters } = req.query as Record<
        string,
        unknown
      >;

      if (parameters.name && typeof parameters.name == "string") {
        if (
          parameters.nameMatching == null ||
          parameters.nameMatching === "true"
        ) {
          parameters.name = {
            $regex: parameters.name,
            $options: "i",
          };

          delete parameters.nameMatching;
        }
      } else {
        delete parameters.name;
        delete parameters.nameMatching;
      }

      // Discriminate by role, exclude search results whose userId fields
      // do not match requestee.
      if (req.user?.role === "OWNER") {
        parameters.userId = req.user.userId;
      }

      const response = await this.petService.search(
        parameters,
        Number(limit) || undefined,
        Number(page) || undefined,
      );
      res.status(200).json({
        message: "Paginated pets fetched successfully",
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };

  // private deduceIfPlainOrRegex(fieldObject: {
  //   regex: boolean | string;
  //   text: string;
  // }) {
  //   if (fieldObject.regex === true || fieldObject.regex === "true") {
  //     return RegExp(fieldObject.text);
  //   }
  //   return fieldObject.text;
  // }
}
