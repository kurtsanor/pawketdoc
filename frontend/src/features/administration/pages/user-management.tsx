import { Pagination } from "@/shared/components/pagination";
import {
  IconSearch,
  IconUser,
  IconStethoscope,
  IconBuilding,
  IconShieldCheck,
  IconBan,
  IconCheck,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";

type Role = "vet" | "lgu" | "admin" | "owner";
type Status = "active" | "suspended" | "pending";

interface UserAccount {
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

const MOCK_USERS: UserAccount[] = [
  {
    id: "1",
    name: "Dr. Maria Santos",
    email: "maria.santos@vetclinic.ph",
    role: "vet",
    status: "active",
    organization: "City Veterinary Clinic",
    licenseNumber: "VET-2019-0045",
    createdAt: "2025-01-10",
    lastActive: "2025-08-09",
  },
  {
    id: "2",
    name: "Ms. Anna Cruz",
    email: "anna.cruz@lgu-city.gov.ph",
    role: "lgu",
    status: "active",
    lguOffice: "City Agriculture Office",
    createdAt: "2025-02-15",
    lastActive: "2025-08-08",
  },
  {
    id: "3",
    name: "Admin User",
    email: "admin@pawketdoc.ph",
    role: "admin",
    status: "active",
    createdAt: "2024-11-01",
    lastActive: "2025-08-09",
  },
  {
    id: "4",
    name: "John Reyes",
    email: "john.reyes@gmail.com",
    role: "owner",
    status: "active",
    createdAt: "2025-03-20",
    lastActive: "2025-08-07",
  },
  {
    id: "5",
    name: "Dr. Paul Dizon",
    email: "paul.dizon@petvet.ph",
    role: "vet",
    status: "suspended",
    organization: "PetVet Clinic",
    licenseNumber: "VET-2020-0078",
    createdAt: "2025-04-05",
    lastActive: "2025-07-30",
  },
  {
    id: "6",
    name: "Ms. Liza Tan",
    email: "liza.tan@lgu-city.gov.ph",
    role: "lgu",
    status: "pending",
    lguOffice: "City Health Office",
    createdAt: "2025-08-01",
    lastActive: "2025-08-01",
  },
];

const formatDisplayDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const UserManagementPage = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [selected, setSelected] = useState<UserAccount | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const filtered = MOCK_USERS.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      (user.organization ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (user.lguOffice ?? "").toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus =
      statusFilter === "all" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-lg">
          Manage vet, LGU, admin, and pet owner accounts.
        </p>

        {/* Filters */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-200 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-hover w-full"
              placeholder="Search by name, email, or organization"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as any)}
                className="border border-gray-200 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-accent-hover"
              >
                <option value="all">All roles</option>
                <option value="vet">Veterinarians</option>
                <option value="lgu">LGU Officers</option>
                <option value="admin">Admins</option>
                <option value="owner">Pet Owners</option>
              </select>
            </div>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="border border-gray-200 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-accent-hover"
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-5 overflow-hidden rounded-md border-neutral-200">
          <table className="min-w-full">
            <thead className="bg-off-white">
              <tr>
                <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
                  User
                </th>
                <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
                  Role
                </th>
                <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
                  Status
                </th>
                <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
                  Organization / Office
                </th>
                <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
                  Joined on
                </th>
                <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 bg-white">
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-zinc-500"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                paginated.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-off-white cursor-pointer"
                    onClick={() => setSelected(user)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-off-white text-zinc-700">
                          {user.role === "vet" ? (
                            <IconStethoscope size={22} />
                          ) : user.role === "lgu" ? (
                            <IconBuilding size={22} />
                          ) : user.role === "admin" ? (
                            <IconShieldCheck size={22} />
                          ) : (
                            <IconUser size={22} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{user.name}</p>
                          <p className="truncate text-sm text-zinc-500">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm capitalize text-zinc-700">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-sm font-medium capitalize ${
                          user.status === "active"
                            ? "text-emerald-700"
                            : user.status === "suspended"
                              ? "text-red-700"
                              : "text-amber-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-zinc-600 sm:table-cell">
                      {user.organization ?? user.lguOffice ?? "—"}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-zinc-600 md:table-cell">
                      {formatDisplayDate(user.lastActive)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="rounded-md p-1 text-red-800 transition-colors hover:bg-off-white"
                          title="Suspend"
                          onClick={(e) => {
                            e.stopPropagation();
                            // suspend logic
                          }}
                        >
                          <IconBan size={18} />
                        </button>
                        <button
                          className="rounded-md p-1 text-emerald-800 transition-colors hover:bg-off-white"
                          title="Verify"
                          onClick={(e) => {
                            e.stopPropagation();
                            // verify logic
                          }}
                        >
                          <IconCheck size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filtered.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <UserDetailModal
          isOpen={!!selected}
          onClose={() => setSelected(null)}
          user={selected}
        />
      )}
    </div>
  );
};

const UserDetailModal = ({
  isOpen,
  onClose,
  user,
}: {
  isOpen: boolean;
  onClose: () => void;
  user: UserAccount;
}) => {
  const formatDisplayDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (!isOpen) return null;

  const roleIcon =
    user.role === "vet" ? (
      <IconStethoscope size={22} />
    ) : user.role === "lgu" ? (
      <IconBuilding size={22} />
    ) : user.role === "admin" ? (
      <IconShieldCheck size={22} />
    ) : (
      <IconUser size={22} />
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl rounded-md bg-white shadow-xl max-h-[90vh] overflow-auto animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">User Details</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          >
            <IconX size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="border-b border-neutral-200 p-6 md:border-b-0 md:border-r md:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg text-zinc-700">
                {roleIcon}
              </div>
              <div>
                <p className="text-sm font-semibold capitalize">{user.role}</p>
                <p className="text-xs text-zinc-500">
                  {user.organization ?? user.lguOffice ?? "Pet Owner"}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Email
                </p>
                <p className="mt-0.5 text-zinc-700">{user.email}</p>
              </div>

              {user.licenseNumber && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    PRC License
                  </p>
                  <p className="mt-0.5 text-zinc-700">{user.licenseNumber}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Member Since
                </p>
                <p className="mt-0.5 text-zinc-700">
                  {formatDisplayDate(user.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Last Active
                </p>
                <p className="mt-0.5 text-zinc-700">
                  {formatDisplayDate(user.lastActive)}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:col-span-2">
            <h3 className="text-xl font-semibold text-zinc-900">{user.name}</h3>
            <p className="text-sm text-zinc-500">
              {user.organization ?? user.lguOffice ?? "Pet Owner"}
            </p>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={onClose}
                className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button className="rounded-md p-2 text-red-800 transition-colors hover:bg-off-white">
                <IconTrash size={20} />
              </button>
              <button className="rounded-md p-2 text-emerald-800 transition-colors hover:bg-off-white">
                <IconCheck size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
