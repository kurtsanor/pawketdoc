import { AuditLogService } from "./audit-log.service.js";
import { AUDIT_ACTIONS, AuditAction } from "./audit-log.types.js";
import { Roles } from "../user/user.types.js";

export type AuditActor = {
  userId: string;
  role: Roles;
};

export const auditAction = (action: string): AuditAction => {
  if (!AUDIT_ACTIONS.includes(action as AuditAction)) {
    throw new Error(`Unsupported audit action: ${action}`);
  }
  return action as AuditAction;
};

export const writeAuditLog = async (
  auditLogService: AuditLogService,
  actor: AuditActor,
  action: AuditAction,
  entity: string,
  entityId?: string,
  metadata?: Record<string, unknown>,
): Promise<void> => {
  try {
    await auditLogService.create({
      actorId: actor.userId,
      actorRole: actor.role,
      action,
      entity,
      ...(entityId ? { entityId } : {}),
      ...(metadata ? { metadata } : {}),
    });
  } catch (error) {
    console.error("Failed to write audit log", error);
  }
};
