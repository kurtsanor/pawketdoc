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

  findByPet = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.recordService.findByPet(
        String(req.params.petId),
        req.query as unknown as RecordFilters,
        req.user!,
      );
      res.json({ message: "Records retrieved successfully", data: result });
    } catch (error) {
      next(error);
    }
  };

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

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.recordService.remove(String(req.params.recordId), req.user!);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  addAttachments = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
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

  getAttachment = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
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
