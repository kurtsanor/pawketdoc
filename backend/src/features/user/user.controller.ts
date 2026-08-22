import { inject, injectable } from "tsyringe";
import { UserService } from "./user.service.js";
import { Request, Response, NextFunction } from "express";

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
      const response = await this.userService.verify(id);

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
      const response = await this.userService.enable(id);

      res.status(200).json({ message: "User is now enabled" });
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
}
