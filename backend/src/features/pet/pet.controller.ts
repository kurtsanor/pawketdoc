import { inject, injectable } from "tsyringe";
import { Request, Response, NextFunction } from "express";
import { PetService } from "./pet.service.js";
import { text } from "node:stream/consumers";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetController {
  constructor(@inject(PetService) private petService: PetService) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = await this.petService.create(req.body);
      res.status(201).json({ message: "Pet created successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const petId = req.params.petId as string;
      const response = await this.petService.update(petId, req.body);
      res.status(200).json({ message: "Pet updated successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const petId = req.params.petId as string;
      const response = await this.petService.remove(petId);
      res.status(200).json({ message: "Pet removed successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  search = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.body.name) {
        if (typeof(req.body.name) == "object") {
          req.body.name = this.deduceIfPlainOrRegex(req.body.name)
        }
      }

      const response = await this.petService.search(req.body as any);
      res.status(200).json({ message: "Pets fetched successfully", data: response });
    } catch (error) {
      next(error);
    }
  };

  private deduceIfPlainOrRegex(fieldObject : { regex : boolean, text : string }) {
    if (fieldObject.regex) {
      console.log(RegExp(fieldObject.text))
      return RegExp(fieldObject.text)
    }
    return text
  }
}
