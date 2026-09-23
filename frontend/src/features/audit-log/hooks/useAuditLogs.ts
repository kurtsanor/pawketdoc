import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAuditLogs, type AuditLogQuery } from "../api/get-audit-logs";

export const useAuditLogs = (query: AuditLogQuery) =>
  useQuery({
    queryKey: ["audit-logs", query],
    queryFn: () => getAuditLogs(query),
    placeholderData: keepPreviousData,
  });
