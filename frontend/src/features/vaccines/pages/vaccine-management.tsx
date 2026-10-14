import { Header } from "@/shared/components/header";
import { ConfirmationBox } from "@/features/sharing/components/modals/confirmation-box";
import { IconPlus, IconSearch, IconSelector } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { VaccineRequestTable } from "../components/vaccine-request-table";
import { VaccineTable } from "../components/vaccine-table";
import { VaccineFormModal } from "../components/modals/vaccine-form-modal";
import { useManagedVaccines } from "../hooks/useManagedVaccines";
import { useUpdateVaccine } from "../hooks/useUpdateVaccine";
import type { ManagedVaccine } from "../types/vaccine.types";

type SpeciesFilter = "ALL" | "Dog" | "Cat";
type StatusFilter = "ALL" | "Active" | "Inactive";

/**
 * Page component for managing the vaccines available in vaccination records, including searching, filtering, adding, editing, and activating or deactivating vaccines. Vaccines are never deleted so existing vaccination records stay intact.
 * @returns The rendered VaccineManagementPage component.
 */
export const VaccineManagementPage = () => {
  const {
    data: vaccineResponse,
    isLoading,
    isError,
    refetch,
  } = useManagedVaccines();
  const { mutate: updateVaccine } = useUpdateVaccine();

  const [activeTab, setActiveTab] = useState<"catalog" | "requests">("catalog");
  const [searchQuery, setSearchQuery] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState<SpeciesFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [isVaccineFormOpen, setIsVaccineFormOpen] = useState(false);
  const [vaccineToEdit, setVaccineToEdit] = useState<ManagedVaccine>();
  const [vaccineToDeactivate, setVaccineToDeactivate] =
    useState<ManagedVaccine>();
  const filterDropdownRef = useRef<HTMLDivElement>(null);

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

  const vaccines = (vaccineResponse?.data ?? []).filter(
    (vaccine) =>
      vaccine.vaccineName
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase()) &&
      (speciesFilter === "ALL" || vaccine.species === speciesFilter) &&
      (statusFilter === "ALL" ||
        (statusFilter === "Active" ? vaccine.isActive : !vaccine.isActive)),
  );

  const toggleStatus = (vaccine: ManagedVaccine) => {
    if (vaccine.isActive) {
      setVaccineToDeactivate(vaccine);
    } else {
      updateVaccine({ vaccineId: vaccine._id, payload: { isActive: true } });
    }
  };

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="Vaccine Management"
          subtitle="Manage the vaccines available in vaccination records."
        />

        <div
          className="mt-5 flex gap-2 border-b border-neutral-200"
          role="group"
          aria-label="Vaccine views"
        >
          {(["catalog", "requests"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeTab === tab}
              onClick={() => {
                setActiveTab(tab);
                setIsFilterDropdownOpen(false);
              }}
              className={`px-4 py-3 font-semibold ${activeTab === tab ? "border-b-2 border-accent text-accent" : "text-zinc-500"}`}
            >
              {tab === "catalog" ? "Catalog" : "Requests"}
            </button>
          ))}
        </div>

        {activeTab === "catalog" ? (
          <>
            {/* Filters */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-xs">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <IconSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-md border border-neutral-300 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  placeholder="Search vaccines"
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
                    <span>
                      {speciesFilter === "ALL" && statusFilter === "ALL"
                        ? "Filter"
                        : [
                            speciesFilter === "ALL" ? null : speciesFilter,
                            statusFilter === "ALL" ? null : statusFilter,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                    </span>
                    <IconSelector size={20} />
                  </button>

                  {isFilterDropdownOpen && (
                    <div className="absolute right-0 z-20 mt-1.5 max-h-80 w-56 overflow-y-auto rounded-md bg-white p-2 shadow-xl">
                      <p className="px-2 py-1 text-xs font-semibold text-zinc-400">
                        Species
                      </p>
                      {(["ALL", "Dog", "Cat"] as SpeciesFilter[]).map(
                        (species) => (
                          <button
                            key={species}
                            onClick={() => setSpeciesFilter(species)}
                            className={`w-full rounded-md p-1.5 text-left font-medium tracking-tight ${
                              speciesFilter === species
                                ? "bg-accent text-white"
                                : "text-zinc-700 hover:bg-zinc-100"
                            } hover:cursor-pointer`}
                            role="menuitem"
                          >
                            {species === "ALL" ? "All species" : species}
                          </button>
                        ),
                      )}
                      <p className="mt-1 px-2 py-1 text-xs font-semibold text-zinc-400">
                        Status
                      </p>
                      {(["ALL", "Active", "Inactive"] as StatusFilter[]).map(
                        (status) => (
                          <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`w-full rounded-md p-1.5 text-left font-medium tracking-tight ${
                              statusFilter === status
                                ? "bg-accent text-white"
                                : "text-zinc-700 hover:bg-zinc-100"
                            } hover:cursor-pointer`}
                            role="menuitem"
                          >
                            {status === "ALL" ? "All statuses" : status}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setVaccineToEdit(undefined);
                    setIsVaccineFormOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:cursor-pointer hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                >
                  <IconPlus size={20} />
                  Vaccine
                </button>
              </div>
            </div>

            {/* Table */}
            {isLoading && !vaccineResponse ? (
              <p className="mt-5">Loading vaccines...</p>
            ) : isError ? (
              <p role="alert" className="mt-5 text-sm text-red-error">
                Unable to load vaccines.{" "}
                <button
                  type="button"
                  className="underline"
                  onClick={() => refetch()}
                >
                  Retry
                </button>
              </p>
            ) : (
              <VaccineTable
                vaccines={vaccines}
                onEdit={(vaccine) => {
                  setVaccineToEdit(vaccine);
                  setIsVaccineFormOpen(true);
                }}
                onToggleStatus={toggleStatus}
              />
            )}
          </>
        ) : (
          <VaccineRequestTable />
        )}
      </div>

      {/* Add / edit modal */}
      {isVaccineFormOpen && (
        <VaccineFormModal
          key={vaccineToEdit?._id ?? "new"}
          isOpen={isVaccineFormOpen}
          onClose={() => setIsVaccineFormOpen(false)}
          vaccine={vaccineToEdit}
        />
      )}

      {/* Deactivate confirmation */}
      {vaccineToDeactivate && (
        <ConfirmationBox
          title={`You'll deactivate ${vaccineToDeactivate.vaccineName} for ${vaccineToDeactivate.species}s!`}
          content={
            "It can no longer be selected for new vaccination records. Existing records are not affected. Do you want to proceed?"
          }
          choiceTitles={"yesNoReverse"}
          whenAccepted={() => {
            updateVaccine({
              vaccineId: vaccineToDeactivate._id,
              payload: { isActive: false },
            });
          }}
          setDialogVisibility={() => setVaccineToDeactivate(undefined)}
        />
      )}
    </div>
  );
};
