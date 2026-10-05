import { Header } from "@/shared/components/header";
import { Pagination } from "@/shared/components/pagination";
import {
  IconFilter,
  IconPlus,
  IconSelector,
  IconSearch,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { FilterableUserTable } from "../components/filterable-user-table";
import { UserFormModal } from "../components/modals/user-form-modal";
import { useDisable } from "../hooks/useDisable";
import { useEnable } from "../hooks/useEnable";
import { useUsers } from "../hooks/useUsers";
import { useSearchParams } from "react-router-dom";

export type Role = "OWNER" | "VETERINARIAN" | "LGU" | "ADMIN";
export type Status = "active" | "suspended" | "pending";

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  organization?: string;
  lguOffice?: string;
  licenseNumber?: string;
  createdAt: string;
  lastActive: string;
}

/**
 * Page component for managing user accounts, including filtering, searching, and viewing user details. It displays a list of users in a table format with pagination and allows the admin to view detailed information about each user in a modal.
 * @returns The rendered UserManagementPage component.
 */
export const UserManagementPage = () => {
  const [delayedSearchQuery, setDelayedSearchQuery] = useState("");
  const [activeSearchQuery, applySearchQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams({
    page: "1",
    limit: "10",
  });
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 3;
  const activeRole = searchParams.get("role") as Role | null;
  const activeStatus = searchParams.get("status") as Status | null;

  const { data: users, isLoading } = useUsers({
    page,
    limit,
    search: activeSearchQuery,
    role: activeRole || "ALL",
  });
  const { mutate: disableUser } = useDisable();
  const { mutate: enableUser } = useEnable();

  const [isUserFormOpen, setIsUserFormOpen] = useState(false);
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const filterDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const delayUntilQuery = setTimeout(() => {
      applySearchQuery(delayedSearchQuery);
    }, 500);

    return () => clearTimeout(delayUntilQuery);
  }, [delayedSearchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(event.target as Node)
      ) {
        setIsFilterDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading && !users) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="User Management"
          subtitle="Manage vet, LGU, admin, and pet owner accounts."
        />

        {/* Filters */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              onChange={(e) => setDelayedSearchQuery(e.target.value)}
              className="w-full rounded-md border border-neutral-300 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              placeholder="Search users"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="mr-1 font-semibold">Filter by</label>
            <div className="relative" ref={filterDropdownRef}>
              <button
                onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-off-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                aria-expanded={isFilterDropdownOpen}
                aria-haspopup="menu"
              >
                {/* <IconFilter size={20} /> */}
                <span>{activeRole || "Filter"}</span>
                <IconSelector size={20} />
              </button>

              {isFilterDropdownOpen && (
                <div className="absolute right-0 z-20 mt-1.5 max-h-80 w-56 overflow-y-auto rounded-md bg-white p-2 shadow-xl">
                  <p className="px-2 py-1 text-xs font-semibold text-zinc-400">
                    Role
                  </p>
                  {["ALL", "OWNER", "VETERINARIAN", "LGU", "ADMIN"].map(
                    (role) => (
                      <button
                        key={role}
                        onClick={() => {
                          setSearchParams((prev) => {
                            prev.set("role", role);
                            return prev;
                          });
                          setIsFilterDropdownOpen(false);
                        }}
                        className={`w-full rounded-md p-1.5 text-left font-medium tracking-tight ${
                          activeRole === role
                            ? "bg-accent text-white"
                            : "text-zinc-700 hover:bg-zinc-100"
                        } hover:cursor-pointer`}
                        role="menuitem"
                      >
                        {roleLabelFor(role)}
                      </button>
                    ),
                  )}
                  {/* <p className="mt-1 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    Status
                  </p>
                  {["all", "active", "suspended", "pending"].map((status) => (
                    <button
                      key={status}
                      onClick={() =>
                        setSearchParams((prev) => ({
                          ...prev,
                          status: status === "all" ? undefined : status,
                        }))
                      }
                      className={`w-full p-2 text-left font-medium capitalize text-zinc-900 transition-colors hover:cursor-pointer hover:bg-zinc-100 focus:outline-none 
                      `}
                      role="menuitem"
                    >
                      {status === "all" ? "All statuses" : status}
                    </button>
                  ))} */}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsUserFormOpen(true)}
              className="inline-flex items-center gap-1 rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:cursor-pointer hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
            >
              <IconPlus size={20} />
              User
            </button>
          </div>
        </div>

        {/* Table */}
        <FilterableUserTable
          paginated={users?.data?.users!}
          onToggleStatus={(userId, isActive) => {
            if (isActive) {
              disableUser(userId);
            } else {
              enableUser(userId);
            }
          }}
        />

        {/* Pagination */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-sm text-zinc-500">
            Rows per page
            <select
              value={limit}
              onChange={(event) => {
                setSearchParams((prev) => ({
                  ...prev,
                  page: "1",
                  limit: event.target.value,
                }));
              }}
              className="rounded-md border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-zinc-700 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              {[3, 5, 10, 20].map((rows) => (
                <option key={rows} value={rows}>
                  {rows}
                </option>
              ))}
            </select>
          </label>
          {users?.data?.pagination?.pages! > 1 && (
            <Pagination
              currentPage={users?.data?.pagination.page!}
              totalPages={users?.data?.pagination.pages!}
              totalItems={users?.data?.pagination.total!}
              pageSize={limit}
              onPageChange={(page) => {
                setSearchParams((prev) => ({
                  ...prev,
                  page: page.toString(),
                  limit: limit.toString(),
                }));
              }}
            />
          )}
        </div>
      </div>

      {/* Detail modal */}
      {isUserFormOpen && (
        <UserFormModal
          isOpen={isUserFormOpen}
          onClose={() => setIsUserFormOpen(false)}
        />
      )}
    </div>
  );
};

const roleLabelFor = (role: string) => {
  switch (role) {
    case "VETERINARIAN":
      return "Veterinarians";
    case "LGU":
      return "LGU Officers";
    case "ADMIN":
      return "Admins";
    case "OWNER":
      return "Pet Owners";
    default:
      return "All roles";
  }
};
