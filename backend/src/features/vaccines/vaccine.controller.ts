import type { Request, Response, NextFunction } from "express";
import { inject, injectable } from "tsyringe";
import { VaccineService } from "./vaccine.service.js";
import { vaccineQuerySchema } from "./vaccine.schema.js";

@injectable()
export class VaccineController {
  constructor(@inject(VaccineService) private vaccineService: VaccineService) {}

  findAvailable = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = vaccineQuerySchema.safeParse(req.query);
      if (!query.success) {
        res.status(400).json({ message: "Species must be Dog or Cat" });
        return;
      }
      const data = await this.vaccineService.findAvailable(query.data.species);
      res.json({ message: "Vaccines retrieved successfully", data });
    } catch (error) {
      next(error);
    }
  };
}
