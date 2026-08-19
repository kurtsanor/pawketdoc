import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { AuthService } from "./auth.service.js";
import { RegisterDto } from "./auth.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class AuthController {
  constructor(@inject(AuthService) private authService: AuthService) {}

  /**
   * Registers a new user based on their role.
   * @returns a message indicating successful registration and the created user data
   * @throws an error if the registration fails
   */
  register = async (req: Request, res: Response, next: NextFunction) => {
    const filesArray = req.files as Express.Multer.File[] | undefined;
    const payload: RegisterDto = {
      ...req.body,
      files: filesArray ? filesArray.map((file) => file.buffer) : [],
    };
    try {
      const response = await this.authService.register(payload);
      res
        .status(201)
        .json({ message: "User registered successfully", data: response });
    } catch (error) {
      next(error);
    }
  };
}
