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

  /**
   * Retrieves all vaccines, including inactive ones, for the admin.
   * @returns the vaccines with their manufacturers and record counts
   */
  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.vaccineService.findAll();
      res
        .status(200)
        .json({ message: "Vaccines retrieved successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves the active manufacturers that can be assigned to a vaccine.
   * @returns the active manufacturers
   */
  findManufacturers = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data = await this.vaccineService.findManufacturers();
      res
        .status(200)
        .json({ message: "Manufacturers retrieved successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Creates a new vaccine.
   * @returns a success message and the new vaccine
   */
  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.vaccineService.create(req.body, req.user!);
      res.status(201).json({ message: "Vaccine created successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Updates an existing vaccine, including activating or deactivating it.
   * @returns a success message and the updated vaccine
   */
  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const vaccineId: string = req.params.vaccineId as string;
      const data = await this.vaccineService.update(
        vaccineId,
        req.body,
        req.user!,
      );
      res.status(200).json({ message: "Vaccine updated successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves pending vaccine requests for the admin.
   * @returns the pending requests
   */
  findRequests = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.vaccineService.findRequests();
      res.json({ message: "Vaccine requests retrieved successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Adds a reviewed request to the catalog.
   * @returns the approved vaccine
   */
  processRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.vaccineService.processRequest(
        String(req.params.vaccineId),
        req.body,
        req.user!,
      );
      res.json({
        message: data.isActive
          ? "Vaccine request approved"
          : "Vaccine request rejected and added to catalog as inactive",
        data,
      });
    } catch (error) {
      next(error);
    }
  };
}
