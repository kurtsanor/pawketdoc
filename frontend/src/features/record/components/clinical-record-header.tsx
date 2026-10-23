import { Header } from "@/shared/components/header";
import { IconPlus, IconSearch, IconSelector } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { RecordType } from "../types/record.types";

interface ClinicalRecordHeaderProps {
  setIsModalOpen: (isOpen: boolean) => void;
  recordType: RecordType | undefined;
  setRecordType: (recordType: RecordType | undefined) => void;
  search: string;
  setSearch: (search: string) => void;  
}

const recordTypeOptions: RecordType[] = [
  "Vaccination",
  "Medical Examination",
  "Treatment",
  "Medication",
  "Laboratory Test",
  "Procedure",
  "Observation",
];

/**
 * Header component for the clinical records section, displaying the title, subtitle, and action buttons for filtering and adding records.
 * @param param0 The props for the ClinicalRecordHeader component, including the function to set the modal open state.
 * @returns The rendered ClinicalRecordHeader component.
 */
export const ClinicalRecordHeader = ({
  setIsModalOpen,
  recordType,
  setRecordType,
  search,
  setSearch,
}: ClinicalRecordHeaderProps) => {
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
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

  return (
    <>
      <Header
        title="Clinical Records"
        subtitle="A comprehensive timeline of health history of all pets under your care."
      />
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          {/* Search Icon Container */}
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <IconSearch className="h-5 w-5 text-gray-400" />
          </div>
          {/* Input Field */}
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="border border-neutral-300 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 w-full"
            placeholder="Title, Notes"
          />
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <label className="mr-1 hidden font-semibold sm:inline">
            Filter by
          </label>
          <div
            className="relative min-w-0 flex-1 sm:flex-none"
            ref={filterDropdownRef}
          >
            <button
              onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
              className="inline-flex h-10 w-full items-center justify-between gap-2 rounded-md border border-neutral-300 bg-off-white px-3 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 sm:w-auto sm:px-4"
              aria-expanded={isFilterDropdownOpen}
              aria-haspopup="menu"
            >
              <span>{recordType ?? "Filter"}</span>
              <IconSelector size={20} />
            </button>

            {isFilterDropdownOpen && (
              <div className="absolute right-0 z-20 mt-1.5 max-h-80 w-56 overflow-y-auto rounded-md bg-white p-2 shadow-xl">
                <p className="px-2 py-1 text-xs font-semibold text-zinc-400">
                  Record type
                </p>
                <button
                  onClick={() => {
                    setRecordType(undefined);
                    setIsFilterDropdownOpen(false);
                  }}
                  className="w-full rounded-md p-1.5 text-left font-medium tracking-tight text-zinc-700 hover:cursor-pointer hover:bg-zinc-100"
                  role="menuitem"
                >
                  All records
                </button>

                {recordTypeOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setRecordType(option);
                      setIsFilterDropdownOpen(false);
                    }}
                    className={`w-full rounded-md p-1.5 text-left font-medium tracking-tight ${
                      recordType === option
                        ? "bg-accent text-white"
                        : "text-zinc-700 hover:bg-zinc-100"
                    } hover:cursor-pointer`}
                    role="menuitem"
                  >
                    <span className="font-medium tracking-tight">{option}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-accent px-3 py-2 font-medium text-white transition-colors hover:cursor-pointer hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 sm:px-4"
          >
            <IconPlus size={20} />
            Add Record
          </button>
        </div>
      </div>
    </>
  );
};
