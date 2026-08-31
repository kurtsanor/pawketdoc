import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { VetService } from "./vet.service.js";

@injectable()
export class VetController {
  constructor(@inject(VetService) private vetService: VetService) {}

  getSharedPets = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pets = await this.vetService.getSharedPets(req.user!.userId);
      res.json({ message: "Shared pets retrieved successfully", data: pets });
    } catch (error) {
      next(error);
    }
  };

  searchSharedPets = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const name = req.query.name as string;
      const pets = await this.vetService.searchSharedPets(req.user!.userId, name);
      res.json({ message: "Search results retrieved successfully", data: pets });
    } catch (error) {
      next(error);
    }
  };

    getRecords = async (req: Request, res: Response, next: NextFunction) => {
    const petId = req.params.petId;
    if (!petId || typeof petId !== "string") {
      return res.status(400).json({ error: "Invalid pet ID" });
    }
    try {
      const records = await this.vetService.getRecordsForPet(petId);
      res.json({ message: "Records retrieved successfully", data: records });
    } catch (error) {
      next(error);
    }
  };

  addRecord = async (req: Request, res: Response, next: NextFunction) => {
    const petId = req.params.petId;
    if (!petId || typeof petId !== "string") {
      return res.status(400).json({ error: "Invalid pet ID" });
    }
    try {
      const record = await this.vetService.addRecordForPet(
        req.user!.userId,
        petId,
        req.body,
      );
      res.status(201).json({ message: "Record added successfully", data: record });
    } catch (error) {
      next(error);
    }
  };
}