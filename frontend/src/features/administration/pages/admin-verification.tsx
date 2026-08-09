import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import {
  IconSearch,
  IconStethoscope,
  IconBuilding,
  IconUser,
  IconMail,
  IconCalendar,
  IconAlertCircle,
  IconCheck,
  IconX,
  IconUserCheck,
  IconUserX,
  IconFileDescription,
  IconEye,
  IconThumbUp,
  IconThumbDown,
} from "@tabler/icons-react";
import { useState } from "react";
import { VerificationDetailModal } from "../components/modals/verification-detail-modal";

type Role = "vet" | "lgu";

interface PendingAccount {
  id: string;
  name: string;
  email: string;
  role: Role;
  organization?: string;
  licenseNumber?: string;
  lguOffice?: string;
  submittedOn: string;
  documents: string[];
}

const MOCK_PENDING: PendingAccount[] = [
  {
    id: "1",
    name: "Dr. Maria Santos",
    email: "maria.santos@vetclinic.ph",
    role: "vet",
    organization: "City Veterinary Clinic",
    licenseNumber: "VET-2019-0045",
    submittedOn: "2025-08-05",
    documents: ["license.pdf", "id_front.jpg", "id_back.jpg"],
  },
  {
    id: "2",
    name: "Dr. John Reyes",
    email: "john.reyes@animalcare.ph",
    role: "vet",
    organization: "Animal Care Center",
    licenseNumber: "VET-2021-0112",
    submittedOn: "2025-08-04",
    documents: ["license.pdf", "certificate.pdf"],
  },
  {
    id: "3",
    name: "Ms. Anna Cruz",
    email: "anna.cruz@lgu-city.gov.ph",
    role: "lgu",
    lguOffice: "City Agriculture Office",
    submittedOn: "2025-08-03",
    documents: ["appointment_letter.pdf", "id.jpg"],
  },
  {
    id: "4",
    name: "Dr. Paul Dizon",
    email: "paul.dizon@petvet.ph",
    role: "vet",
    organization: "PetVet Clinic",
    licenseNumber: "VET-2020-0078",
    submittedOn: "2025-08-02",
    documents: ["license.pdf", "clinic_permit.pdf"],
  },
  {
    id: "5",
    name: "Ms. Liza Tan",
    email: "liza.tan@lgu-city.gov.ph",
    role: "lgu",
    lguOffice: "City Health Office",
    submittedOn: "2025-08-01",
    documents: ["appointment_letter.pdf", "id.jpg", "clearance.pdf"],
  },
  {
    id: "6",
    name: "Dr. Kim Lopez",
    email: "kim.lopez@cityvet.ph",
    role: "vet",
    organization: "City Vet Services",
    licenseNumber: "VET-2022-0033",
    submittedOn: "2025-07-30",
    documents: ["license.pdf"],
  },
];

const formatDisplayDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const AdminVerificationPage = () => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("grid");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");
  const [selected, setSelected] = useState<PendingAccount | null>(null);

  const filtered = MOCK_PENDING.filter((acc) => {
    const matchesSearch =
      acc.name.toLowerCase().includes(search.toLowerCase()) ||
      acc.email.toLowerCase().includes(search.toLowerCase()) ||
      (acc.organization ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (acc.lguOffice ?? "").toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "all" || acc.role === roleFilter;

    return matchesSearch && matchesRole;
  }).sort(
    (a, b) =>
      new Date(b.submittedOn).getTime() - new Date(a.submittedOn).getTime(),
  );

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        <h1 className="text-3xl font-bold">Verifications</h1>
        <p className="text-lg">
          Review and approve or reject vet and LGU officer accounts.
        </p>

        <div className="flex justify-between items-center mt-5">
          <div className="relative max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-200 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-hover w-full"
              placeholder="Search name, email, or organization"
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
              </select>
            </div>
            <ListGrid mode={layoutMode} onChange={setLayoutMode} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-md border border-neutral-200 p-8 text-center text-zinc-500">
            No pending applications found.
          </div>
        ) : (
          <div
            className={`mt-5 ${
              layoutMode === "grid"
                ? "grid grid-cols-3 gap-4"
                : "flex flex-col gap-3"
            }`}
          >
            {filtered.map((acc) =>
              layoutMode === "grid" ? (
                <VerificationCardGrid
                  key={acc.id}
                  account={acc}
                  onView={() => setSelected(acc)}
                />
              ) : (
                <VerificationCardList
                  key={acc.id}
                  account={acc}
                  onView={() => setSelected(acc)}
                />
              ),
            )}
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <VerificationDetailModal
          isOpen={!!selected}
          onClose={() => setSelected(null)}
          account={selected}
        />
      )}
    </div>
  );
};

const VerificationCardGrid = ({
  account,
  onView,
}: {
  account: PendingAccount;
  onView: () => void;
}) => {
  const isVet = account.role === "vet";

  return (
    <div
      className="flex flex-col border border-neutral-200 rounded-md overflow-hidden hover:shadow-sm hover:cursor-pointer"
      onClick={onView}
    >
      {/* Top bar with role badge */}
      <div
        className={`flex items-center justify-between px-2 py-2 bg-off-white`}
      >
        <div className="flex items-center gap-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700">
            {isVet ? <IconStethoscope size={18} /> : <IconBuilding size={18} />}
          </div>
          <span className={`text-xs font-semibold`}>
            {isVet ? "Veterinarian" : "LGU Officer"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-amber-700">
          <IconAlertCircle size={14} />
          Pending
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <h2 className="text-lg font-semibold">{account.name}</h2>
        <p className="text-sm text-zinc-500">
          {isVet ? account.organization : account.lguOffice}
        </p>

        <span className="mt-1 inline-flex items-center gap-1 text-sm text-zinc-400">
          <IconMail size={14} />
          {account.email}
        </span>

        <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
          <IconCalendar size={14} />
          Submitted: {formatDisplayDate(account.submittedOn)}
        </div>

        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
          <IconFileDescription size={14} />
          {account.documents.length} document(s)
        </div>
      </div>

      {/* Separator */}
      <div className="mx-3 border-t border-neutral-200" />

      {/* Actions */}
      <div className="flex items-center justify-end gap-2 p-2">
        <button
          className="rounded-md p-1 text-red-800 transition-colors hover:bg-off-white"
          title="Reject"
        >
          <IconThumbDown size={20} />
        </button>
        <button
          className="rounded-md p-1 text-emerald-800 transition-colors hover:bg-off-white"
          title="Approve"
        >
          <IconThumbUp size={20} />
        </button>
      </div>
    </div>
  );
};

const VerificationCardList = ({
  account,
  onView,
}: {
  account: PendingAccount;
  onView: () => void;
}) => {
  const isVet = account.role === "vet";

  return (
    <div
      className="flex items-center gap-3 border border-neutral-200 rounded-md p-3"
      onClick={onView}
    >
      {/* Left section: role icon + basic info */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-off-white text-zinc-700">
            {isVet ? <IconStethoscope size={20} /> : <IconBuilding size={20} />}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold">{account.name}</h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-amber-700">
              <IconAlertCircle size={14} />
              Pending
            </span>
          </div>
          <p className="text-sm text-zinc-500">
            {isVet ? account.organization : account.lguOffice}
          </p>
          <span className="mt-0.5 inline-flex items-center gap-1 text-sm text-zinc-400">
            <IconMail size={14} />
            {account.email}
          </span>
        </div>
      </div>

      {/* Right section: actions */}
      <div className="flex items-center gap-2">
        <button
          className="rounded-md p-1 text-red-800 transition-colors hover:bg-off-white"
          title="Reject"
          onClick={(e) => {
            e.stopPropagation();
            // optional: direct reject action
          }}
        >
          <IconThumbDown size={20} />
        </button>
        <button
          className="rounded-md p-1 text-emerald-800 transition-colors hover:bg-off-white"
          title="Approve"
          onClick={(e) => {
            e.stopPropagation();
            // optional: direct approve action
          }}
        >
          <IconThumbUp size={20} />
        </button>
      </div>
    </div>
  );
};
