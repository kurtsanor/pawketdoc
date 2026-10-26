import type { NextFunction, Request, Response } from "express";
import { container } from "tsyringe";
import { TokenService } from "../lib/token.service.js";
import { Roles } from "../features/user/user.types.js";
import { RecordQuery } from "../features/record/record.schema.js";
import { AuditLogQuery } from "../features/audit-log/audit-log.schema.js";
import { UserModel } from "../features/user/user.model.js";

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        role: Roles;
        iat: number;
        exp: number;
      };
      validatedQuery?: RecordQuery;
      validatedAuditLogQuery?: AuditLogQuery;
    }
  }
}

/**
 * Middleware to authenticate requests using JWT tokens.
 * @returns void
 */

const authenticate = async ( req: Request, res: Response, next: NextFunction, ) => {
  const token = req.cookies?.accessToken;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const tokenService = container.resolve(TokenService);

  let decoded;

  try {
    decoded = tokenService.verifyToken(token);
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const user = await UserModel.findById(decoded.userId)
      .select("role enabled");

    if (
      !user ||
      !user.enabled ||
      user.role !== decoded.role
    ) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    req.user = JSON.parse(JSON.stringify(decoded));
    return next();
  } catch (error) {
    return next(error);
  }
};

export default authenticate;
