import type { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { DocumentService } from "./document.service.js";

@injectable()
export class DocumentController {
  constructor(
    @inject(DocumentService) private documentService: DocumentService,
  ) {}

  /**
   * Uploads a document for a specific pet.
   * This method handles the HTTP request, invokes the DocumentService to perform the upload,
   * and sends the appropriate HTTP response.
   * @returns a JSON response containing a success message and the uploaded document data, or an error if the upload fails.
   */
  upload = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const document = await this.documentService.upload(
        String(req.params.petId),
        req.file,
        req.user!,
      );
      res
        .status(201)
        .json({ message: "Document uploaded successfully", data: document });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves all documents associated with a specific pet.
   * @returns a JSON response containing a success message and the list of documents, or an error if the retrieval fails.
   */
  findByPet = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const documents = await this.documentService.findByPet(
        String(req.params.petId),
        req.user!,
      );
      res.json({
        message: "Documents retrieved successfully",
        data: documents,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves a private download URL for a specific document.
   * @returns a JSON response containing a success message and the download URL, or an error if the retrieval fails.
   */
  download = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const download = await this.documentService.getDownloadUrl(
        String(req.params.documentId),
        req.user!,
      );
      res.json({
        message: "Document download URL generated successfully",
        data: download,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Removes a document by its ID.
   * @returns a 204 No Content response if the removal is successful, or an error if the removal fails.
   */
  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.documentService.remove(
        String(req.params.documentId),
        req.user!,
      );
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
