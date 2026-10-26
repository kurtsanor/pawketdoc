import { z } from "zod";
import { AUDIT_ACTIONS } from "./audit-log.types.js";

export const auditLogQuerySchema = z
  .object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(20),
    search: z.string().trim().min(1).max(100).optional(),
    actorId: z
      .string()
      .trim()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid actor ID")
      .optional(),
    action: z.enum(AUDIT_ACTIONS).optional(),
    entity: z.string().trim().min(1).optional(),
    fromDate: z.coerce.date().optional(),
    toDate: z.coerce.date().optional(),
  })
  .refine(
    (data) =>
      !data.fromDate ||
      !data.toDate ||
      data.fromDate <= data.toDate,
    {
      message: "`fromDate` must be earlier than or equal to `toDate`",
      path: ["toDate"],
    },
  );

export type AuditLogQuery = z.infer<typeof auditLogQuerySchema>;
