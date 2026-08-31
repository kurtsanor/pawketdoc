import type { NextFunction, Request, Response } from "express";
import { VetAccessModel } from "../features/veterinarian/vetAccess.model.js";

const checkVetAccess = async (req: Request, res: Response, next: NextFunction) => {
  const petId = req.params.petId;
  const vetId = req.user!.userId;

  if (!petId || typeof petId !== "string") {
    return res.status(400).json({ error: "Invalid pet ID" });
  }

  try {
    const access = await VetAccessModel.findOne({
      vetId,
      petId,
      status: "active",
    });
    if (!access) {
      return res.status(403).json({ error: "You do not have access to this pet" });
    }
    next();
  } catch (error) {
    next(error);
  }
};

export default checkVetAccess;