import {
  IconArrowLeft,
  IconCheck,
  IconSearch,
  IconShieldCheck,
  IconStethoscope,
  IconTrash,
  IconUserCheck,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

interface VetOption {
  id: string;
  name: string;
  clinic: string;
  verified: boolean;
}

// Sample initial data: Vets who currently have access
const INITIAL_ACCESS_VETS: VetOption[] = [
  {
    id: "1",
    name: "Dr. Sarah Jenkins",
    clinic: "Paws & Claws Clinic",
    verified: true,
  },
];

// Sample directory of all vets available to add
const DIRECTORY_VETS: VetOption[] = [
  {
    id: "1",
    name: "Dr. Sarah Jenkins",
    clinic: "Paws & Claws Clinic",
    verified: true,
  },
  {
    id: "2",
    name: "Dr. Mark Rivera",
    clinic: "Central Vet Care",
    verified: true,
  },
  {
    id: "3",
    name: "Dr. Elena Rostova",
    clinic: "Metro Animal Hospital",
    verified: true,
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    clinic: "City Vet Specialists",
    verified: false,
  },
];

interface GrantAccessProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateAccess?: (vets: VetOption[]) => void;
}

const GrantAccess = ({ isOpen, onClose, onUpdateAccess }: GrantAccessProps) => {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [accessList, setAccessList] =
    useState<VetOption[]>(INITIAL_ACCESS_VETS);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsClosing(false);
    } else if (isRendered) {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 150);
  };

  const handleAddVet = (vet: VetOption) => {
    if (accessList.some((item) => item.id === vet.id)) return;
    const updated = [...accessList, vet];
    setAccessList(updated);
    if (onUpdateAccess) onUpdateAccess(updated);
    setSearchQuery("");
    setIsDropdownOpen(false);
  };

  const handleRemoveVet = (vetId: string) => {
    const updated = accessList.filter((item) => item.id !== vetId);
    setAccessList(updated);
    if (onUpdateAccess) onUpdateAccess(updated);
  };

  // Filter available vets that are NOT already in accessList
  const searchResults = DIRECTORY_VETS.filter(
    (vet) =>
      !accessList.some((item) => item.id === vet.id) &&
      (vet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vet.clinic.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  if (!isRendered) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4`}
      onClick={handleClose}
    >
      <div
        className={`bg-white min-h-110 rounded-md shadow-2xl w-full max-w-lg overflow-hidden p-4 flex flex-col gap-5 ${
          isClosing
            ? "animate-[modalSlideUp_0.15s_cubic-bezier(0.4,0,1,1)_forwards]"
            : "animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex flex-col items-center text-center pt-1">
          <button
            onClick={handleClose}
            className="absolute left-0 top-0 text-zinc-600 hover:text-zinc-900 rounded-md p-1 transition-colors"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-2">
            <IconStethoscope size={22} />
          </div>

          <h3 className="font-semibold text-zinc-900 text-lg sm:text-xl">
            Veterinary Access
          </h3>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-65 mt-1">
            Add doctors or clinics to grant read access to this pet's record.
          </p>
        </div>

        {/* Top Search Input with Floating Dropdown */}
        <div className="relative w-full" ref={dropdownRef}>
          <div className="flex items-center gap-2 border border-gray-200/80 rounded-md px-3 py-2 text-zinc-700 focus-within:border-accent focus-within:bg-white transition-all">
            <IconSearch size={16} className="text-zinc-400 shrink-0" />
            <input
              type="text"
              placeholder="Add people, vets, or clinics..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              className="w-full bg-transparent text-xs sm:text-base focus:outline-none placeholder:text-zinc-400"
            />
          </div>

          {/* Floating Results Dropdown Menu */}
          {isDropdownOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 z-10 bg-white border border-zinc-200 rounded-md shadow-xl max-h-48 overflow-y-auto p-1.5 flex flex-col gap-1">
              {searchResults.length > 0 ? (
                searchResults.map((vet) => (
                  <button
                    key={vet.id}
                    type="button"
                    onClick={() => handleAddVet(vet)}
                    className="w-full flex items-center justify-between p-2 rounded-md hover:bg-accent/10 transition-colors text-left group"
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-zinc-800">
                          {vet.name}
                        </span>
                        {vet.verified && (
                          <IconShieldCheck
                            size={14}
                            className="text-emerald-600"
                          />
                        )}
                      </div>
                      <span className="text-sm text-zinc-500">
                        {vet.clinic}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-medium text-accent">
                      <IconUserCheck size={16} />
                      <span>Add</span>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-center text-xs text-zinc-400 py-4">
                  No vets found matching "{searchQuery}"
                </p>
              )}
            </div>
          )}
        </div>

        {/* Existing Access List View (Always Visible) */}
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-zinc-700">Who has access</span>
          <div className="max-h-48 overflow-y-auto flex flex-col gap-2 pr-1">
            {accessList.length > 0 ? (
              accessList.map((vet) => (
                <div
                  key={vet.id}
                  className="flex items-center justify-between p-2.5 rounded-md border border-zinc-200 bg-white"
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-zinc-800">
                        {vet.name}
                      </span>
                      {vet.verified && (
                        <IconShieldCheck
                          size={14}
                          className="text-emerald-600"
                          title="Verified Clinic"
                        />
                      )}
                    </div>
                    <span className="text-sm text-zinc-500">{vet.clinic}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveVet(vet.id)}
                    className="p-1.5 text-zinc-400 hover:text-rose-600 rounded-md transition-colors"
                    title="Revoke Access"
                  >
                    <IconTrash size={20} />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-center text-xs text-zinc-400 py-6">
                No veterinarians currently have access. Use the search bar above
                to add one.
              </p>
            )}
          </div>
        </div>

        {/* Done / Save Button */}
        <button
          onClick={handleClose}
          className="w-full py-2 rounded-md font-medium text-xs sm:text-sm bg-accent hover:bg-accent-hover text-white transition-colors cursor-pointer mt-1"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default GrantAccess;
