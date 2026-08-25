import { inject, injectable } from "tsyringe";
import { Request, Response, NextFunction } from "express";
import { PetService } from "./pet.service.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetController {
  constructor(@inject(PetService) private petService: PetService) {}
}
