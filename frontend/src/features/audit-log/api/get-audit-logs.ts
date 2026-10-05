import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";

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
] as const;

export type AuditAction = (typeof AUDIT_ACTIONS)[number];

export interface AuditActor {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

export interface AuditLog {
  _id: string;
  actorId: AuditActor;
  actorRole: string;
  action: AuditAction;
  entity: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface AuditLogPage {
  data: AuditLog[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AuditLogQuery {
  page: number;
  limit: number;
  search?: string;
  entity?: string;
  action?: AuditAction;
  fromDate?: string;
  toDate?: string;
}

export const getAuditLogs = async (
  query: AuditLogQuery,
): Promise<ApiResponse<AuditLogPage>> => {
  const response = await axiosInstance.get("/api/audit-logs", {
    params: query,
  });
  return response.data;
};
