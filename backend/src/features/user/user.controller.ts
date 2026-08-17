import { inject, injectable } from "tsyringe";
import { UserService } from "./user.service.js";
import { Request, Response, NextFunction } from "express";

@injectable() // Marks the class as a singleton to be managed by the engine
export class UserController {
  constructor(@inject(UserService) private userService: UserService) {}
}
