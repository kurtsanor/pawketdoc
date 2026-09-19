import { Header } from "@/shared/components/header";
import {
  IconFilter,
  IconPlus,
  IconSearch,
  IconSelector,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { RecordType } from "../types/record.types";

interface RecordHeaderProps {
  setIsModalOpen: (isOpen: boolean) => void;
  recordType: RecordType | undefined;
  setRecordType: (recordType: RecordType | undefined) => void;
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
 * Header component for the health records section, displaying the title, subtitle, and action buttons for filtering and adding records.
 * @param param0 The props for the RecordHeader component, including the function to set the modal open state.
 * @returns The rendered RecordHeader component.
 */
export const RecordHeader = ({
  setIsModalOpen,
  recordType,
  setRecordType,
}: RecordHeaderProps) => {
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
        title="Records"
        subtitle="A comprehensive timeline of health history."
      />
      <div className="flex items-center justify-between">
        <div className="relative max-w-xs w-full">
          {/* Search Icon Container */}
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <IconSearch className="h-5 w-5 text-gray-400" />
          </div>
          {/* Input Field */}
          <input
            type="text"
            className="border border-neutral-300 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 w-full"
            placeholder="Title, Description, or Date"
          />
        </div>

        <div className="flex gap-2">
          <div className="relative" ref={filterDropdownRef}>
            <button
              onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
              className="bg-off-white hover:cursor-pointer border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              aria-expanded={isFilterDropdownOpen}
              aria-haspopup="menu"
            >
              <IconFilter size={20} />
              <span>{recordType ?? "Filter"}</span>
              <IconSelector size={21} />
            </button>

            {isFilterDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-56 rounded-md bg-white border border-neutral-300 shadow-sm p-1 z-20">
                <button
                  onClick={() => {
                    setRecordType(undefined);
                    setIsFilterDropdownOpen(false);
                  }}
                  className="w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  role="menuitem"
                >
                  <IconFilter size={20} className="mt-0.5 shrink-0" />
                  <span className="font-medium text-zinc-900 tracking-tight">
                    All Records
                  </span>
                </button>

                {recordTypeOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setRecordType(option);
                      setIsFilterDropdownOpen(false);
                    }}
                    className={`w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 ${
                      recordType === option ? "bg-zinc-100" : ""
                    }`}
                    role="menuitem"
                  >
                    <span className="font-medium text-zinc-900 tracking-tight">
                      {option}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-accent hover:bg-accent-hover hover:cursor-pointer inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
          >
            <IconPlus size={20} />
            Add Record
          </button>
        </div>
      </div>
    </>
  );
};
