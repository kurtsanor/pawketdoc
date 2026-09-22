import type { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { RecordService } from "./record.service.js";
import type {
  CreateRecordDto,
  RecordFilters,
  UpdateRecordDto,
} from "./record.types.js";

@injectable()
export class RecordController {
  constructor(@inject(RecordService) private recordService: RecordService) {}

  /**
   * Creates a new record for a pet.
   * @returns a success message and the created record if successful, otherwise throws an error
   */
  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await this.recordService.create(
        req.body as CreateRecordDto,
        req.user!,
      );
      res
        .status(201)
        .json({ message: "Record created successfully", data: record });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Deletes a specific record by its ID.
   * @returns a success message if successful, otherwise throws an error
   */
  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.recordService.delete(String(req.params.recordId), req.user!);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves records for a specific pet, applying optional filters such as record type, creator, date range, and search terms.
   * It also handles pagination and sorting of the results.
   * @returns a success message and the retrieved records if successful, otherwise throws an error
   */
  findByPet = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.recordService.findByPet(
        String(req.params.petId),
        req.validatedQuery as RecordFilters,
        req.user!,
      );
      res.json({ message: "Records retrieved successfully", data: result });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves a specific record by its ID.
   * @returns a success message and the retrieved record if successful,
   * otherwise throws an error
   */
  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await this.recordService.findById(
        String(req.params.recordId),
        req.user!,
      );
      res.json({ message: "Record retrieved successfully", data: record });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves all records associated with the authenticated user, applying optional filters such as record type, creator, date range, and search terms.
   * @returns a success message and the retrieved records if successful, otherwise throws an error
   */
  findAllByUserId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.recordService.findAllByUserId(
        req.user?.userId!,
        req.validatedQuery as RecordFilters,
      );
      res.json({ message: "Records retrieved successfully", data: result });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Updates a specific record by its ID with the provided payload.
   * @returns a success message and the updated record if successful, otherwise throws an error
   */
  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await this.recordService.update(
        String(req.params.recordId),
        req.body as UpdateRecordDto,
        req.user!,
      );
      res.json({ message: "Record updated successfully", data: record });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Removes a specific record by its ID.
   * @returns a success message if successful, otherwise throws an error
   */
  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.recordService.remove(String(req.params.recordId), req.user!);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  /**
   * Adds attachments to a specific record by its ID.
   * @returns a success message and the updated record if successful, otherwise throws an error
   */
  addAttachments = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await this.recordService.addAttachments(
        String(req.params.recordId),
        (req.files as Express.Multer.File[] | undefined) ?? [],
        req.user!,
      );
      res
        .status(201)
        .json({ message: "Attachments uploaded successfully", data: record });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves the download URL for a specific attachment of a record by its ID.
   * @returns a success message and the download URL if successful, otherwise throws an error
   */
  getAttachment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const attachment = await this.recordService.getAttachmentDownloadUrl(
        String(req.params.recordId),
        String(req.params.attachmentId),
        req.user!,
      );
      res.json({
        message: "Attachment download URL generated successfully",
        data: attachment,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Removes a specific attachment from a record by its ID.
   * @returns a success message if successful, otherwise throws an error
   */
  removeAttachment = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      await this.recordService.removeAttachment(
        String(req.params.recordId),
        String(req.params.attachmentId),
        req.user!,
      );
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
