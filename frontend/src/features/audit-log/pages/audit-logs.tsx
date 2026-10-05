import { Header } from "@/shared/components/header";
import { Pagination } from "@/shared/components/pagination";
import { userImages } from "@/shared/constants/user-images";
import {
  IconChevronDown,
  IconChevronRight,
  IconFilter,
  IconSearch,
  IconSelector,
} from "@tabler/icons-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AUDIT_ACTIONS,
  type AuditAction,
  type AuditLog,
} from "../api/get-audit-logs";
import { useAuditLogs } from "../hooks/useAuditLogs";

const actionLabel = (action: string) =>
  action
    .toLowerCase()
    .split("_")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

const actorName = (log: AuditLog) => {
  if (!log.actorId) return "Unknown user";
  return `${log.actorId.firstName} ${log.actorId.lastName}`.trim();
};

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));

const metadataLabel = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

const formatMetadataValue = (value: unknown): string => {
  if (value === null || value === undefined) return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
};

export const AuditLogsPage = () => {
  const [delayedEntity, setDelayedEntity] = useState("");
  const [activeEntity, setActiveEntity] = useState("");
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams({
    page: "1",
    limit: "10",
  });
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;
  const activeAction = searchParams.get("action") as AuditAction | null;
  const isFilterOpen = searchParams.get("filter") === "open";
  const filterRef = useRef<HTMLDivElement>(null);

  const { data: logs, isLoading } = useAuditLogs({
    page,
    limit,
    ...(activeEntity ? { entity: activeEntity } : {}),
    ...(activeAction ? { action: activeAction } : {}),
    ...(searchParams.get("fromDate")
      ? { fromDate: searchParams.get("fromDate")! }
      : {}),
    ...(searchParams.get("toDate")
      ? { toDate: searchParams.get("toDate")! }
      : {}),
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setActiveEntity(delayedEntity.trim());
      setSearchParams((previous) => {
        previous.set("page", "1");
        return previous;
      });
    }, 500);
    return () => clearTimeout(timeout);
  }, [delayedEntity]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setSearchParams((previous) => {
          previous.delete("filter");
          return previous;
        });
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setSearchParams]);

  const selectAction = (action?: AuditAction) => {
    setSearchParams((previous) => {
      previous.set("page", "1");
      if (action) previous.set("action", action);
      else previous.delete("action");
      previous.delete("filter");
      return previous;
    });
  };

  if (isLoading && !logs) return <div>Loading...</div>;

  const entries = logs?.data?.data ?? [];
  const pagination = logs?.data?.pagination;

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="Audit Logs"
          subtitle="Review activity across users, records, and system actions."
        />

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="search"
              value={delayedEntity}
              onChange={(event) => setDelayedEntity(event.target.value)}
              className="w-full rounded-md border border-neutral-300 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              placeholder="Search entity"
              aria-label="Search audit log entities"
            />
          </div>

          <div className="relative" ref={filterRef}>
            <button
              onClick={() =>
                setSearchParams((previous) => {
                  if (isFilterOpen) previous.delete("filter");
                  else previous.set("filter", "open");
                  return previous;
                })
              }
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-off-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-expanded={isFilterOpen}
              aria-haspopup="menu"
            >
              <IconFilter size={20} />
              <span>{activeAction ? actionLabel(activeAction) : "Filter"}</span>
              <IconSelector size={21} />
            </button>
            {isFilterOpen && (
              <div className="absolute right-0 z-20 mt-1.5 w-56 rounded-md border border-neutral-300 bg-white p-1 shadow-sm">
                <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Action
                </p>
                <button
                  onClick={() => selectAction()}
                  className="w-full p-2 text-left font-medium text-zinc-900 hover:bg-zinc-100"
                  role="menuitem"
                >
                  All actions
                </button>
                {AUDIT_ACTIONS.map((action) => (
                  <button
                    key={action}
                    onClick={() => selectAction(action)}
                    className={`w-full p-2 text-left font-medium text-zinc-900 hover:bg-zinc-100 ${activeAction === action ? "bg-zinc-100" : ""}`}
                    role="menuitem"
                  >
                    {actionLabel(action)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 overflow-x-auto rounded-md border border-neutral-200">
          <table className="min-w-full">
            <thead className="bg-off-white">
              <tr>
                {[
                  "Date and time",
                  "Actor",
                  "Role",
                  "Action",
                  "Entity",
                  "Entity ID",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap border-r border-neutral-100 p-3 text-left font-semibold tracking-tight last:border-r-0"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 bg-white">
              {entries.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-zinc-500"
                  >
                    No audit logs found.
                  </td>
                </tr>
              ) : (
                entries.map((log) => {
                  const isExpanded = expandedLogId === log._id;

                  return (
                    <Fragment key={log._id}>
                      <tr
                        className="cursor-pointer hover:bg-neutral-50 focus-within:bg-neutral-50"
                        tabIndex={0}
                        onClick={() =>
                          setExpandedLogId((previous) =>
                            previous === log._id ? null : log._id,
                          )
                        }
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setExpandedLogId((previous) =>
                              previous === log._id ? null : log._id,
                            );
                          }
                        }}
                        aria-expanded={isExpanded}
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} details for ${actionLabel(log.action)} ${log.entity} audit log`}
                      >
                        <td className="whitespace-nowrap p-3 text-sm text-zinc-600">
                          <div className="flex items-center gap-2">
                            {isExpanded ? (
                              <IconChevronDown
                                size={16}
                                className="shrink-0 text-zinc-500"
                                aria-hidden
                              />
                            ) : (
                              <IconChevronRight
                                size={16}
                                className="shrink-0 text-zinc-500"
                                aria-hidden
                              />
                            )}
                            <span>{formatDate(log.createdAt)}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                              <img
                                src={
                                  userImages[
                                    Math.floor(Math.random() * userImages.length)
                                  ]
                                }
                                alt={actorName(log)}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-medium text-zinc-900">
                                {actorName(log)}
                              </p>
                              <p className="truncate text-sm text-zinc-500">
                                {log.actorId?.email || "wala"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 text-sm text-zinc-600">
                          {log.actorRole}
                        </td>
                        <td className="p-3">
                          <span className="inline-flex rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-zinc-700">
                            {actionLabel(log.action)}
                          </span>
                        </td>
                        <td className="p-3 text-sm font-medium text-zinc-800">
                          {log.entity}
                        </td>
                        <td
                          className="max-w-40 truncate p-3 font-mono text-xs text-zinc-500"
                          title={log.entityId}
                        >
                          {log.entityId || "-"}
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-neutral-50/60">
                          <td colSpan={6} className="p-4">
                            <div className="flex flex-col gap-5">
                              <div className="flex flex-col gap-1">
                                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                                  Audit event
                                </p>
                                <h2 className="text-lg font-semibold text-zinc-900">
                                  {actionLabel(log.action)} {log.entity}
                                </h2>
                                <p className="text-sm text-zinc-500">
                                  {formatDate(log.createdAt)}
                                </p>
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-md border border-neutral-200 bg-white p-3">
                                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                                    Actor
                                  </p>
                                  <p className="mt-1 font-medium text-zinc-900">
                                    {actorName(log)}
                                  </p>
                                  <p className="text-sm text-zinc-500">
                                    {log.actorId?.email || "No email available"}
                                  </p>
                                  <p className="text-sm text-zinc-500">
                                    {log.actorRole}
                                  </p>
                                </div>
                                <div className="rounded-md border border-neutral-200 bg-white p-3">
                                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                                    Entity
                                  </p>
                                  <p className="mt-1 font-medium text-zinc-900">
                                    {log.entity}
                                  </p>
                                  <p className="break-all font-mono text-xs text-zinc-500">
                                    {log.entityId || "No entity ID"}
                                  </p>
                                </div>
                              </div>

                              <div>
                                <h3 className="text-sm font-semibold text-zinc-900">
                                  Details
                                </h3>
                                {log.metadata &&
                                Object.keys(log.metadata).length > 0 ? (
                                  <dl className="mt-3 divide-y divide-neutral-100 rounded-md border border-neutral-200 bg-white">
                                    {Object.entries(log.metadata).map(
                                      ([key, value]) => (
                                        <div
                                          key={key}
                                          className="grid gap-2 p-3 sm:grid-cols-[ minmax(120px,0.35fr)_1fr]"
                                        >
                                          <dt className="text-sm font-medium text-zinc-600">
                                            {metadataLabel(key)}
                                          </dt>
                                          <dd className="min-w-0 whitespace-pre-wrap break-words text-sm text-zinc-800">
                                            {formatMetadataValue(value)}
                                          </dd>
                                        </div>
                                      ),
                                    )}
                                  </dl>
                                ) : (
                                  <p className="mt-3 text-sm text-zinc-500">
                                    No additional details were recorded for this
                                    event.
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-sm text-zinc-500">
            Rows per page
            <select
              value={limit}
              onChange={(event) =>
                setSearchParams((previous) => {
                  previous.set("page", "1");
                  previous.set("limit", event.target.value);
                  return previous;
                })
              }
              className="rounded-md border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-zinc-700 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              {[5, 10, 20, 50].map((rows) => (
                <option key={rows} value={rows}>
                  {rows}
                </option>
              ))}
            </select>
          </label>
          {pagination && pagination.totalPages > 1 && (
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              totalItems={pagination.total}
              pageSize={limit}
              onPageChange={(nextPage) =>
                setSearchParams((previous) => {
                  previous.set("page", nextPage.toString());
                  return previous;
                })
              }
            />
          )}
        </div>
      </div>

    </div>
  );
};
