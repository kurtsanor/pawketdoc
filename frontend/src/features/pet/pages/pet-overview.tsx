import { useState, useRef, useEffect } from "react";
import {
  IconEdit,
  IconShare,
  IconChevronDown,
  IconLink,
  IconStethoscope,
  IconX,
  IconCheck,
  IconSearch,
  IconBuildingHospital,
} from "@tabler/icons-react";
import QuickShareModal from "../components/modals/quick-share-modal";
import GrantAccessModal from "../components/modals/grant-access-modal";

export const PetOverviewPage = () => {
  const [isShareDropdownOpen, setIsShareDropdownOpen] = useState(false);
  const [isQuickShareOpen, setIsQuickShareOpen] = useState(false);
  const [isGrantVetOpen, setIsGrantVetOpen] = useState(false);

  // Grant Vet State
  const [vetSearch, setVetSearch] = useState("");
  const [selectedVet, setSelectedVet] = useState<string | null>(null);
  const [accessDuration, setAccessDuration] = useState("30days");
  const [canAddRecords, setCanAddRecords] = useState(true);
  const [canViewHistory, setCanViewHistory] = useState(true);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsShareDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dummyVets = [
    { id: "1", name: "Dr. Maria Santos", clinic: "City Vet Animal Clinic" },
    { id: "2", name: "Dr. Aris Thorne", clinic: "Companion Care Hospital" },
    { id: "3", name: "Metro Veterinary Clinic", clinic: "Central Branch" },
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl p-4 gap-5">
      <div className="flex flex-col gap-8 rounded-md border border-neutral-200 p-4">
        {/* Header */}
        <header className="flex items-start justify-between">
          <div className="flex gap-4">
            <img
              src="/src/assets/cat.jpg"
              alt="Pet"
              className="w-20 h-20 object-cover rounded-full"
            />
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl font-bold">Mikado</h1>
              <p className="text-zinc-500">British Shorthair</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
              <IconEdit size={20} />
              Edit
            </button>

            {/* Share Record Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsShareDropdownOpen((prev) => !prev)}
                className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors"
                aria-expanded={isShareDropdownOpen}
              >
                <IconShare size={20} />
                <span>Share Record</span>
                <IconChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    isShareDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {isShareDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-md bg-white border border-neutral-200 shadow-lg py-1 z-20">
                  <button
                    onClick={() => {
                      setIsShareDropdownOpen(false);
                      setIsQuickShareOpen(true);
                    }}
                    className="w-full text-left px-3.5 py-2.5 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors"
                  >
                    <IconLink
                      size={18}
                      className="mt-0.5 text-zinc-500 shrink-0"
                    />
                    <div>
                      <div className="font-medium text-zinc-900">
                        Quick share
                      </div>
                      <div className="text-xs text-zinc-500">
                        Generate a read-only link or QR code
                      </div>
                    </div>
                  </button>

                  <div className="my-1 border-t border-neutral-100" />

                  <button
                    onClick={() => {
                      setIsShareDropdownOpen(false);
                      setIsGrantVetOpen(true);
                    }}
                    className="w-full text-left px-3.5 py-2.5 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors"
                  >
                    <IconStethoscope
                      size={18}
                      className="mt-0.5 text-zinc-500 shrink-0"
                    />
                    <div>
                      <div className="font-medium text-zinc-900">
                        Grant vet access
                      </div>
                      <div className="text-xs text-zinc-500">
                        Allow clinical record updates
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="grid grid-cols-3">
          <div className="flex flex-col items-center justify-center p-4 border-r border-neutral-200">
            <h2 className="text-lg font-bold text-accent">October 9, 2026</h2>
            <p className="text-zinc-500">Birthdate</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4 border-r border-neutral-200">
            <h2 className="text-lg font-bold text-accent">Cat</h2>
            <p className="text-zinc-500">Species</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4">
            <h2 className="text-lg font-bold text-accent">British Shorthair</h2>
            <p className="text-zinc-500">Breed</p>
          </div>
        </section>
      </div>

      <article className="border border-neutral-200 p-4 rounded-md">
        <h2 className="text-xl font-bold mb-2">Biography</h2>
        <p className="text-zinc-500">
          Mikado is a friendly and curious cat who loves to play and explore.
        </p>
      </article>

      {/* ── MODAL 1: QUICK SHARE (WITH IMMEDIATE LINK & QR CODE) ── */}
      {isQuickShareOpen && (
        <QuickShareModal
          isOpen={isQuickShareOpen}
          onClose={() => setIsQuickShareOpen(false)}
        />
      )}

      {/* ── MODAL 2: GRANT VET ACCESS ── */}
      {isGrantVetOpen && (
        <GrantAccessModal
          isOpen={isGrantVetOpen}
          onClose={() => setIsGrantVetOpen(false)}
        />
      )}
    </div>
  );
};
