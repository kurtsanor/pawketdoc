import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { AuthService } from "./auth.service.js";
import {
  LoginDto,
  ResendVerificationDto,
  RegisterDto,
  VerifyEmailDto,
} from "./auth.types.js";
import { UserModel } from "../user/user.model.js";
import { CreateUserDto } from "../user/user.types.js";
import { EmailService } from "../../lib/email.service.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class AuthController {
  constructor(
    @inject(AuthService) private authService: AuthService,
    @inject(EmailService) private emailService: EmailService,
  ) {}

  /**
   * Registers a new user based on their role.
   * @returns a message indicating successful registration and the created user data
   * @throws an error if the registration fails
   */
  register = async (req: Request, res: Response, next: NextFunction) => {
    const filesArray = req.files as Express.Multer.File[] | undefined;
    const payload: CreateUserDto = {
      ...req.body,
      files: filesArray ?? [],
    };
    try {
      const response = await this.authService.register(payload);
      res.status(201).json({
        message: "User registered successfully",
        data: {
          _id: response._id,
          email: response.email,
          firstName: response.firstName,
          lastName: response.lastName,
          role: response.role,
          enabled: response.enabled,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Logs in a user based on their email and password.
   * @returns a message indicating successful login and the access token
   * @throws an error if the login fails due to invalid credentials
   */
  login = async (req: Request, res: Response, next: NextFunction) => {
    const payload: LoginDto = req.body;
    try {
      const response = await this.authService.login(payload);

      res.cookie("accessToken", response.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "lax" : "lax",
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      });

      res.json({ message: "User logged in successfully", });
    } catch (error) {
      next(error);
    }
  };

  verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authService.verifyEmail(req.body as VerifyEmailDto);
      res.json({ message: "Email verified successfully. You can now log in." });
    } catch (error) {
      next(error);
    }
  };

  resendVerification = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      await this.authService.resendVerification(
        req.body as ResendVerificationDto,
      );
      res.json({
        message:
          "If an unverified Pet Owner account exists for that email, a verification email has been sent.",
      });
    } catch (error) {
      next(error);
    }
  };

  setupAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authService.setupAccount(
        req.body.token,
        req.body.password,
        req.body.consent === true || req.body.consent === "true",
      );
      res.json({
        message: "Account setup completed successfully. You can now log in.",
      });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authService.logout(req.user!);
      res.clearCookie("accessToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      });
      res.json({ message: "User logged out successfully" });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves the currently authenticated user's information.
   * @returns a message indicating successful retrieval and the user data
   * @throws an error if the retrieval fails
   */
  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      /**
       * Fetch the user from the database using the userId from the request object.
       * Exclude the password field from the returned user data for security.
       */
      const user = await UserModel.findById(req.user?.userId).select(
        "_id email firstName lastName role location",
      );
      res.json({ message: "User retrieved successfully", data: user });
    } catch (error) {
      next(error);
    }
  };
}
