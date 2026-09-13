import type { NextFunction, Request, Response } from "express";
import { assertId, hasVetAccess } from "../features/sharing/sharing.policy.js";

const checkVetAccess = async (req: Request, res: Response, next: NextFunction) => {
  const petId = req.params.petId;
  const vetId = req.user!.userId;

  if (!petId || typeof petId !== "string") {
    return res.status(400).json({ error: "Invalid pet ID" });
  }

  try {
    assertId(petId);
    const access = await hasVetAccess(petId, vetId);
    if (!access) {
      return res.status(403).json({ error: "You do not have access to this pet" });
    }
    next();
  } catch (error) {
    next(error);
  }
};

export default checkVetAccess;
