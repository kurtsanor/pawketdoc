import { Document, Types } from "mongoose";
import { Roles } from "../user/user.types.js";

export const AUDIT_ACTIONS = [
  "CREATE",
  "UPDATE",
  "DELETE",
  "LOGIN",
  "LOGOUT",
  "VERIFY",
  "REJECT",
  "ENABLE",
  "DISABLE",
  "GRANT_ACCESS",
  "REVOKE_ACCESS",
  "EXPORT",
] as const;

export type AuditAction = (typeof AUDIT_ACTIONS)[number];

export type AuditLog = Document & {
  actorId: Types.ObjectId;
  actorRole: Roles;
  action: AuditAction;
  entity: string;
  entityId?: Types.ObjectId;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateAuditLogDto = {
  actorId: string;
  actorRole: Roles;
  action: AuditAction;
  entity: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
};

export type AuditLogFilters = {
  search?: string;
  actorId?: string;
  action?: AuditAction;
  entity?: string;
  fromDate?: Date;
  toDate?: Date;
  page: number;
  limit: number;
};
