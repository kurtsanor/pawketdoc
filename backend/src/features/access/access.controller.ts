import { inject, injectable } from "tsyringe";
import { AccessService } from "./access.service.js";
import { Request, Response, NextFunction } from "express";

@injectable()
export class AccessController {
  constructor(@inject(AccessService) private accessService: AccessService) {}

  /**
   * Grants access to a pet for a specific user.
   * @returns a message indicating the success of the operation and the newly created Access document.
   * @throws an error if the access grant fails, which is passed to the next middleware for handling.
   */
  grant = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload = req.body;
      const petId = req.params.petId;
      const requesterId = req.user?.userId;
      const access = await this.accessService.grant(
        {
          ...payload,
          petId,
          requesterId,
        },
        req.user!,
      );
      res
        .status(201)
        .json({ message: "Access granted successfully", data: access });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Revokes access to a pet for a specific user.
   * @returns a message indicating the success of the operation.
   * @throws an error if the access revocation fails, which is passed to the next middleware for handling.
   */
  revoke = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload = req.body;
      const petId = req.params.petId;
      const requesterId = req.user?.userId;
      await this.accessService.revoke(
        { ...payload, petId, requesterId },
        req.user!,
      );
      res.status(200).json({ message: "Access revoked successfully" });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves all active access records for a specific pet.
   * @returns a list of active access records for the specified pet.
   * @throws an error if the retrieval fails, which is passed to the next middleware for handling.
   */
  findAllWithAccess = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const petId = req.params.petId as string;
      const requesterId = req.user?.userId as string;

      const accessList = await this.accessService.findAllWithAccess({
        petId,
        requesterId,
      });
      res.status(200).json({
        message: "Access list fetched successfully",
        data: accessList,
      });
    } catch (error) {
      next(error);
    }
  };
}
