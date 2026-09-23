import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";
import { AuditLogController } from "./audit-log.controller.js";
import { auditLogQuerySchema } from "./audit-log.schema.js";

const router = Router();
const auditLogController = container.resolve(AuditLogController);

const validateAuditLogQuery = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = auditLogQuerySchema.safeParse(req.query);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: z.treeifyError(result.error),
    });
  }

  req.validatedAuditLogQuery = result.data;
  next();
};

/**
 * Retrieves paginated audit logs for an administrator.
 */
router.get(
  "/",
  authenticate,
  authorizeRoles("ADMIN"),
  validateAuditLogQuery,
  auditLogController.findPaginated,
);

export default router;
