import {
  IconCircleCheck,
  IconCircleX,
  IconDotsVertical,
  IconEdit,
  IconRosetteDiscountCheckFilled,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { ManagedVaccine } from "../types/vaccine.types";

interface VaccineRowProps {
  vaccine: ManagedVaccine;
  onEdit: (vaccine: ManagedVaccine) => void;
  onToggleStatus: (vaccine: ManagedVaccine) => void;
}

/**
 * Table row component that displays a vaccine, including its species, manufacturers, and status. It also provides buttons for editing the vaccine and activating or deactivating it.
 * @param param0 the props for the VaccineRow component, including the vaccine details and the callback functions for editing and toggling its status.
 * @returns the rendered VaccineRow component.
 */
export const VaccineRow = ({
  vaccine,
  onEdit,
  onToggleStatus,
}: VaccineRowProps) => {
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);
  const actionMenuRef = useRef<HTMLDivElement>(null);
  const manufacturerNames = vaccine.manufacturerIds
    .map((manufacturer) => manufacturer.manufacturerName)
    .join(", ");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        actionMenuRef.current &&
        !actionMenuRef.current.contains(event.target as Node)
      ) {
        setIsActionMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsActionMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <tr className="hover:bg-off-white">
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <p className="font-semibold">{vaccine.vaccineName}</p>
          {vaccine.isVerified && (
            <span
              role="img"
              aria-label="Verified"
              title="Verified"
              className="shrink-0 text-accent"
            >
              <IconRosetteDiscountCheckFilled size={16} aria-hidden="true" />
            </span>
          )}
        </div>
        <p className="text-sm text-zinc-500">
          {vaccine.recordCount === 0
            ? "Not used in any record yet"
            : `Used in ${vaccine.recordCount} ${vaccine.recordCount === 1 ? "record" : "records"}`}
        </p>
      </td>

      <td className="px-4 py-3">
        <span className="w-fit rounded-full bg-neutral-100 px-2.5 py-0.5 text-sm font-medium">
          {vaccine.species}
        </span>
      </td>

      <td className="hidden max-w-xs px-4 py-3 text-sm sm:table-cell">
        <p className="truncate" title={manufacturerNames}>
          {manufacturerNames || "-"}
        </p>
      </td>

      <td className="px-4 py-3 text-sm">
        <div className="flex items-center gap-2">
          <div
            className={`rounded-full w-2 h-2 ${vaccine.isActive ? "bg-green-700" : "bg-red-700"} `}
          ></div>
          <span>{vaccine.isActive ? "Active" : "Inactive"}</span>
        </div>
      </td>

      <td className="px-4 py-3">
        <div ref={actionMenuRef} className="relative flex justify-center">
          <button
            type="button"
            aria-label={`Open actions for ${vaccine.vaccineName}`}
            aria-expanded={isActionMenuOpen}
            aria-haspopup="menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-600 transition-colors hover:bg-neutral-200 hover:text-zinc-900 focus:outline-none hover:cursor-pointer"
            onClick={() => setIsActionMenuOpen((open) => !open)}
          >
            <IconDotsVertical size={19} />
          </button>

          {isActionMenuOpen && (
            <div
              className="absolute right-0 top-9 z-20 min-w-40 rounded-md border border-neutral-200 bg-white p-1 shadow-md"
              role="menu"
            >
              <button
                type="button"
                role="menuitem"
                className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus:outline-none"
                onClick={() => {
                  setIsActionMenuOpen(false);
                  onEdit(vaccine);
                }}
              >
                <IconEdit size={17} />
                Edit
              </button>
              <button
                type="button"
                role="menuitem"
                className={`flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-sm font-medium transition-colors focus:outline-none ${
                  vaccine.isActive
                    ? "text-red-700 hover:bg-red-50 hover:text-red-800"
                    : "text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
                onClick={() => {
                  setIsActionMenuOpen(false);
                  onToggleStatus(vaccine);
                }}
              >
                {vaccine.isActive ? (
                  <>
                    <IconCircleX size={17} />
                    Deactivate
                  </>
                ) : (
                  <>
                    <IconCircleCheck size={17} />
                    Activate
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};
