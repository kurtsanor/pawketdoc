import { inject, injectable } from "tsyringe";
import { UserService } from "./user.service.js";
import { Request, Response, NextFunction } from "express";
import { BaseUser } from "./user.types.js";
import { SearchVerifiedVetsDto } from "../sharing/sharing.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class UserController {
  constructor(@inject(UserService) private userService: UserService) {}

  /**
   * Sets the verification status of a veterinarian to true
   * @returns a success message
   */
  verify = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id: string = req.params.id as string;
      const response = await this.userService.verify(id, req.user!);

      res.status(200).json({ message: "User is now verified" });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Sets the "enabled" status of a user to true
   * @returns a success message
   */
  enable = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id: string = req.params.id as string;
      const response = await this.userService.enable(id, req.user!);

      res.status(200).json({ message: "User is now enabled" });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Disables a user account by setting the "enabled" status to false.
   * @returns a success message indicating that the user has been disabled.
   */
  disable = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id: string = req.params.id as string;
      const response = await this.userService.disable(id, req.user!);
      res.status(200).json({ message: "User is now disabled" });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Deletes the authenticated user's account without deleting related data.
   */
  deleteMyAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.userService.deleteMyAccount(req.user!.userId, req.user!);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  /** Updates the authenticated owner's profile. */
  updateMyProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.userService.updateMyProfile(
        req.user!.userId,
        req.body,
        req.user!,
      );
      res.json({
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        location: user.location,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Finds all the unverified veterinarians
   * @returns a list of unverified veterinarians
   */
  findAllUnverified = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const response = await this.userService.findAllUnverified();
      res
        .status(200)
        .json({ message: "Unverified veterinarians fetched.", data: response });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Finds a user by their ID and retrieves their associated registration attachments.
   * @returns the user and their registration attachments
   */
  findByIdWithAttachments = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId: string = req.params.id as string;
      const response = await this.userService.findByIdWithAttachments(userId);
      res.status(200).json({
        message: "User and attachments fetched successfully.",
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Removes a user and their associated registration attachments from the database.
   * @returns a success message indicating that the user has been rejected and removed from the database along with their associated registration attachments.
   */
  reject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId: string = req.params.id as string;
      const rejectionReason = req.body?.rejectionReason;
      if (typeof rejectionReason !== "string") {
        throw new Error("Rejection reason is required");
      }
      await this.userService.reject(userId, req.user!, rejectionReason);
      res.status(200).json({ message: "User has been rejected" });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves a paginated list of users based on the provided page and limit query parameters.
   * @returns a paginated list of users along with pagination information.
   */
  findPaginatedUsers = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const page: number = parseInt(req.query.page as string) || 1;
      const limit: number = parseInt(req.query.limit as string) || 10;
      const search: string = (req.query.search as string) || "";
      const role =
        (req.query.role as
          | "OWNER"
          | "VETERINARIAN"
          | "LGU"
          | "ADMIN"
          | "ALL") || "ALL";
      const response = await this.userService.findPaginatedUsers(
        page,
        limit,
        search,
        role,
      );
      res.status(200).json({
        message: "Paginated users fetched.",
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Finds verified veterinarians based on the provided search query.
   * @returns a list of verified veterinarians matching the search criteria.
   */
  findVerifiedVets = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const query: SearchVerifiedVetsDto = req.query as SearchVerifiedVetsDto;
      const data = await this.userService.searchVerifiedVets(query);
      res.status(200).json({
        message: "Verified veterinarians fetched successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Creates a new user in the system by an admin.
   * @returns a success message indicating that the user has been created successfully.
   */
  createByAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload = req.body;
      const response = await this.userService.createByAdmin(payload, req.user!);
      res.status(201).json({
        message: response.setupEmailSent
          ? "Account created successfully. An account setup instruction has been sent to the user's email."
          : "Account created successfully, but the setup email could not be sent. Please contact support to resend the setup instruction.",
      });
    } catch (error) {
      next(error);
    }
  };
}
