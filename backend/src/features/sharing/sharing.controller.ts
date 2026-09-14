import { inject, injectable } from "tsyringe";
import type { NextFunction, Request, Response } from "express";
import { SharingService } from "./sharing.service.js";
import { searchVerifiedVetsSchema } from "./sharing.schema.js";
import { RecordFilters } from "../record/record.types.js";

@injectable()
export class SharingController {
  constructor(@inject(SharingService) private sharingService: SharingService) {}

  /**
   * Creates a temporary sharing link for a pet.
   * @returns a success response if successful, otherwise forwards the error to middleware
   */
  createLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.sharingService.createLink({
        petId: req.params.petId as string,
        requesterId: req.user!.userId,
      });
      res
        .status(201)
        .json({ message: "Sharing link created successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves shared pet records using a temporary token.
   * @returns a success response if successful, otherwise forwards the error to middleware
   */
  findPetByToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.sharingService.findPetByToken(
        req.params.token as string,
      );
      res
        .status(200)
        .json({ message: "Shared pet fetched successfully", data });
    } catch (error) {
      next(error);
    }
  };

  findRecordsByToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const filters = req.validatedQuery as RecordFilters;
      const data = await this.sharingService.findRecordsByToken(
        req.params.token as string,
        filters,
      );
      res
        .status(200)
        .json({ message: "Shared pet records fetched successfully", data });
    } catch (error) {
      next(error);
    }
  };

  findRecordByIdAndToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data = await this.sharingService.findRecordByIdAndToken(
        req.params.recordId as string,
        req.params.token as string,
      );
      res
        .status(200)
        .json({ message: "Shared pet record fetched successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves shared pet documents using a temporary token.
   * @returns a success message and the retrieved documents if successful, otherwise forwards the error to middleware
   */
  findDocumentsByToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data = await this.sharingService.findDocumentsByToken(
        req.params.token as string,
      );
      res
        .status(200)
        .json({ message: "Shared pet documents fetched successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves a temporary download URL for a shared pet document using a sharing token.
   * @returns a success message and the generated URL metadata if successful, otherwise forwards the error to middleware
   */
  findDocumentDownloadUrlByIdAndToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data =
        await this.sharingService.findDocumentDownloadUrlByIdAndToken(
          req.params.documentId as string,
          req.params.token as string,
        );
      res.status(200).json({
        message: "Shared pet document download URL fetched successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Generates a temporary download URL for a record attachment using a sharing token.
   * @returns a success message and the generated URL metadata if successful, otherwise forwards the error to middleware
   */
  findRecordAttachmentByIdAndToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data = await this.sharingService.findRecordAttachmentByIdAndToken(
        req.params.recordId as string,
        req.params.attachmentId as string,
        req.params.token as string,
      );
      res.status(200).json({
        message: "Shared pet record attachment fetched successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Searches the directory of enabled, verified veterinarians.
   * @returns a success response if successful, otherwise forwards the error to middleware
   */
  searchVerifiedVets = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const query = searchVerifiedVetsSchema.parse(req.query);
      const data = await this.sharingService.searchVerifiedVets(query);
      res.status(200).json({
        message: "Verified veterinarians fetched successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves the active veterinarian access grants for a pet.
   * @returns a success response if successful, otherwise forwards the error to middleware
   */
  findAllWithAccess = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data = await this.sharingService.findAllWithAccess({
        petId: req.params.petId as string,
        requesterId: req.user!.userId,
      });
      res
        .status(200)
        .json({ message: "Access list fetched successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Grants a verified veterinarian access to a pet.
   * @returns a success response if successful, otherwise forwards the error to middleware
   */
  grant = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.sharingService.grant({
        petId: req.params.petId as string,
        vetId: req.params.vetId as string,
        requesterId: req.user!.userId,
      });
      res.status(200).json({ message: "Access granted successfully", data });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Revokes a veterinarian access grant for a pet.
   * @returns a success response if successful, otherwise forwards the error to middleware
   */
  revoke = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.sharingService.revoke({
        petId: req.params.petId as string,
        vetId: req.params.vetId as string,
        requesterId: req.user!.userId,
      });
      res.status(200).json({ message: "Access revoked" });
    } catch (error) {
      next(error);
    }
  };
}
