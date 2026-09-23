import type { NextFunction, Request, Response } from "express";
import { container } from "tsyringe";
import { TokenService } from "../lib/token.service.js";
import { Roles } from "../features/user/user.types.js";
import { RecordQuery } from "../features/record/record.schema.js";
import { AuditLogQuery } from "../features/audit-log/audit-log.schema.js";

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
const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.accessToken;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const tokenService = container.resolve(TokenService);

    const decoded = tokenService.verifyToken(token);

    req.user = JSON.parse(JSON.stringify(decoded));
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
};

export default authenticate;
