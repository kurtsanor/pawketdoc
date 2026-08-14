import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { VerificationDetailModal } from "../components/modals/verification-detail-modal";
import { VerificationToggleableDisplay } from "../components/verification-toggleable-display";

type Role = "vet" | "lgu";

export interface PendingAccount {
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

/**
 * The AdminVerificationPage component displays a list of pending account verifications for veterinarians and LGU officers. It allows the admin to search, filter by role, and view details of each pending account. The component also provides a modal for viewing detailed information about a selected account.
 * @returns the rendered AdminVerificationPage component.
 */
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
          <VerificationToggleableDisplay
            filtered={filtered}
            layoutMode={layoutMode}
            setSelected={setSelected}
          />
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
