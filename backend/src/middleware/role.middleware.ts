import { Roles } from "../features/user/user.types.js";
import { Request, Response, NextFunction } from "express";

/**
 * Restricts api routes based on allowed user roles.
 * @param allowedRoles the roles allowed to access
 * @returns nothing
 * @throws a 403 forbidden response
 */
export const authorizeRoles =
  (...allowedRoles: Roles[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    // Check first if request is authenticated
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Check if the user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
