import type { ManagedVaccine } from "../types/vaccine.types";
import { VaccineRow } from "./vaccine-row";

interface VaccineTableProps {
  vaccines: ManagedVaccine[];
  onEdit: (vaccine: ManagedVaccine) => void;
  onToggleStatus: (vaccine: ManagedVaccine) => void;
}

/**
 * A vaccine table component that displays a list of vaccines in a table format, including their name, species, manufacturers, and status. It also provides callback functions for editing a vaccine and toggling its status.
 * @param param0 The props for the VaccineTable component.
 * @returns The rendered VaccineTable component.
 */
export const VaccineTable = ({
  vaccines,
  onEdit,
  onToggleStatus,
}: VaccineTableProps) => {
  return (
    <div className="mt-5 overflow-visible border rounded-md border-neutral-200">
      <table className="min-w-full">
        <thead className="bg-off-white">
          <tr>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Vaccine
            </th>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Species
            </th>
            <th className="hidden p-3 text-left font-semibold tracking-tight border-r border-neutral-100 sm:table-cell">
              Manufacturers
            </th>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Status
            </th>
            <th className="p-3 text-left font-semibold tracking-tight">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 bg-white">
          {vaccines.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="px-4 py-10 text-center text-sm text-zinc-500"
              >
                No vaccines found.
              </td>
            </tr>
          ) : (
            vaccines.map((vaccine) => (
              <VaccineRow
                key={vaccine._id}
                vaccine={vaccine}
                onEdit={onEdit}
                onToggleStatus={onToggleStatus}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
