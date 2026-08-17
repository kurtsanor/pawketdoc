import { Router } from "express";
import { UserController } from "./user.controller.js";
import { container } from "tsyringe";

const router = Router();

// Automatically inject dependencies into the UserController using tsyringe
const userController = container.resolve(UserController);

// router.post("/", userController.create);

export default router;
