import {
  IconArrowLeft,
  IconRosetteDiscountCheckFilled,
  IconSearch,
  IconShieldCheck,
  IconTrash,
  IconUserCheck,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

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
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [accessList, setAccessList] =
    useState<VetOption[]>(INITIAL_ACCESS_VETS);

  const dropdownRef = useRef<HTMLDivElement>(null);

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
    onClose();
  };

  const handleAddVet = (vet: VetOption) => {
    if (accessList.some((item) => item.id === vet.id)) return;

    const updated = [...accessList, vet];

    setAccessList(updated);

    if (onUpdateAccess) {
      onUpdateAccess(updated);
    }

    setSearchQuery("");
    setIsDropdownOpen(false);
  };

  const handleRemoveVet = (vetId: string) => {
    const updated = accessList.filter((item) => item.id !== vetId);

    setAccessList(updated);

    if (onUpdateAccess) {
      onUpdateAccess(updated);
    }
  };

  const searchResults = DIRECTORY_VETS.filter(
    (vet) =>
      !accessList.some((item) => item.id === vet.id) &&
      (vet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vet.clinic.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className="flex w-full max-w-lg flex-col gap-5 overflow-hidden rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            onClick={handleClose}
            className="absolute left-0 top-0 rounded-md p-1 text-zinc-600 transition-colors hover:text-zinc-900"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="text-lg font-semibold text-zinc-900 sm:text-2xl">
            Veterinary Access
          </h3>

          <p className="mt-1 max-w-65 text-xs text-zinc-500 sm:text-base">
            Add veterinarians who can view and add to this pet&apos;s record.
          </p>
        </div>

        {/* Search Input with Floating Dropdown */}
        <div className="relative w-full" ref={dropdownRef}>
          <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-zinc-700 transition-all focus-within:border-accent focus-within:bg-white">
            <IconSearch size={16} className="shrink-0 text-zinc-400" />

            <input
              type="text"
              placeholder="Vet name, email"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              className="w-full bg-transparent text-xs placeholder:text-zinc-400 focus:outline-none sm:text-base"
            />
          </div>

          {/* Search Results Dropdown */}
          {isDropdownOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full z-10 mt-1.5 flex max-h-41 flex-col gap-1 overflow-y-auto rounded-md border border-zinc-200 bg-white p-1.5 shadow-xl">
              {searchResults.length > 0 ? (
                searchResults.map((vet) => (
                  <button
                    key={vet.id}
                    type="button"
                    onClick={() => handleAddVet(vet)}
                    className="flex w-full items-center hover:cursor-pointer justify-between rounded-md p-2 text-left transition-colors hover:bg-zinc-50"
                  >
                    {/* Vet Info */}
                    <div className="flex items-center gap-3">
                      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                        <img
                          src={`https://ui-avatars.com/api/?name=${vet.name}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
                          alt={`${vet.name}`}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-col text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-zinc-800">
                            {vet.name}
                          </span>

                          {vet.verified && (
                            <IconRosetteDiscountCheckFilled
                              size={14}
                              className="text-sky-600"
                              title="Verified Clinic"
                            />
                          )}
                        </div>

                        <span className="text-sm text-zinc-500">
                          {vet.clinic}
                        </span>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <p className="py-4 text-center text-xs text-zinc-400">
                  No vets found matching &quot;{searchQuery}&quot;
                </p>
              )}
            </div>
          )}
        </div>

        {/* Existing Access List */}
        <div className="flex flex-col gap-3">
          <span className="text-lg font-semibold tracking-tight">
            Veterinarians with Access
          </span>

          <div className="flex max-h-48 flex-col gap-3 overflow-y-auto pr-1">
            {accessList.length > 0 ? (
              accessList.map((vet) => (
                <div key={vet.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                      <img
                        src={`https://ui-avatars.com/api/?name=${vet.name}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
                        alt={`${vet.name}`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-zinc-800">
                          {vet.name}
                        </span>

                        {vet.verified && (
                          <IconRosetteDiscountCheckFilled
                            size={14}
                            className="text-sky-600"
                            title="Verified Clinic"
                          />
                        )}
                      </div>

                      <span className="text-sm text-zinc-500">
                        {vet.clinic}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveVet(vet.id)}
                    className="rounded-md p-1.5 text-zinc-400 transition-colors hover:text-rose-600"
                    title="Revoke Access"
                  >
                    <IconTrash size={20} />
                  </button>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-xs text-zinc-400">
                No veterinarians currently have access. Use the search bar above
                to add one.
              </p>
            )}
          </div>
        </div>

        {/* Done Button */}
        <button
          onClick={handleClose}
          className="mt-1 w-full cursor-pointer rounded-md bg-accent py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:text-base"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default GrantAccess;
