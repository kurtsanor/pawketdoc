import type { NextFunction, Request, Response } from "express";
import { Roles } from "../features/user/user.types.js";

const requireRole = (...allowedRoles: Roles[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
};

export default requireRole;