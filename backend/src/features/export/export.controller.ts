import type { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { ExportService } from "./export.service.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import { auditAction, writeAuditLog } from "../audit-log/audit-log.helper.js";

@injectable()
export class ExportController {
  constructor(
    @inject(ExportService) private exportService: ExportService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  /** Downloads the authenticated owner's pet and record data as CSV files in a ZIP. */
  exportPetData = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const archive = await this.exportService.exportPetData(req.user!.userId);
      await writeAuditLog(
        this.auditLogService,
        req.user!,
        auditAction("EXPORT"),
        "User",
        req.user!.userId,
        { type: "DATA_EXPORT" },
      );
      const date = new Date().toISOString().slice(0, 10);

      res
        .status(200)
        .set({
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="pawketdoc-pet-data-${date}.zip"`,
          "Content-Length": String(archive.length),
        })
        .send(archive);
    } catch (error) {
      next(error);
    }
  };
}
