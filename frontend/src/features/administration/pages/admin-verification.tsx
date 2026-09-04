import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { VerificationToggleableDisplay } from "../components/verification-toggleable-display";
import { Header } from "@/shared/components/header";

type Role = "vet" | "lgu";

/**
 * The AdminVerificationPage component displays a list of pending account verifications for veterinarians and LGU officers. It allows the admin to search, filter by role, and view details of each pending account. The component also provides a modal for viewing detailed information about a selected account.
 * @returns the rendered AdminVerificationPage component.
 */
export const AdminVerificationPage = () => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("grid");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="Verifications"
          subtitle="Review and approve or reject vet and LGU officer accounts."
        />

        <div className="flex justify-between items-center mt-5">
          <div className="relative max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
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

        <VerificationToggleableDisplay layoutMode={layoutMode} />
      </div>
    </div>
  );
};
