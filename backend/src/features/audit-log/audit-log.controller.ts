import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { AuditLogService } from "./audit-log.service.js";

@injectable()
export class AuditLogController {
  constructor(
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  /**
   * Retrieves paginated audit logs.
   * @returns a JSON response with the audit logs, pagination metadata, and a success message.
   */
  findPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { actorId, action, entity, search, fromDate, toDate, page, limit } =
        req.validatedAuditLogQuery!;
      const result = await this.auditLogService.findPaginated({
        page,
        limit,
        ...(search !== undefined ? { search } : {}),
        ...(actorId !== undefined ? { actorId } : {}),
        ...(action !== undefined ? { action } : {}),
        ...(entity !== undefined ? { entity } : {}),
        ...(fromDate !== undefined ? { fromDate } : {}),
        ...(toDate !== undefined ? { toDate } : {}),
      });
      res.status(200).json({
        message: "Audit logs retrieved successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
