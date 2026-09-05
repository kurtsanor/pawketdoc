import {
  IconEdit,
  IconShare,
  IconChevronDown,
  IconLink,
  IconStethoscope,
  IconDots,
  IconDotsVertical,
  IconSelector,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { PetStats } from "./pet-stats";
import type { Pet } from "../types/pet.types";

interface OverviewHeaderProps {
  pet: Pet;
  setIsQuickShareOpen: (isOpen: boolean) => void;
  setIsGrantVetOpen: (isOpen: boolean) => void;
  setIsEditModalOpen: (isOpen: boolean) => void;
}

/**
 * Renders the overview header for a pet profile.
 * @param param0 - The pet object containing the name and breed of the pet.
 * @returns The rendered overview header component.
 */
export const OverviewHeader = ({
  pet,
  setIsQuickShareOpen,
  setIsGrantVetOpen,
  setIsEditModalOpen,
}: OverviewHeaderProps) => {
  const [isShareDropdownOpen, setIsShareDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  return (
    <>
      <header className="flex items-start justify-between">
        <div className="flex gap-4">
          <img
            src={pet.photoUrl || "/src/assets/cat.jpg"}
            alt="Pet"
            className="w-25 h-16 object-cover rounded-md"
          />
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold tracking-tight">{pet?.name}</h1>
            <p className="text-zinc-500 text-lg">{pet?.breed}</p>
          </div>
        </div>

        <div className="flex gap-1">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="bg-off-white border hover:cursor-pointer border-neutral-200 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-neutral-100 transition-colors"
          >
            <IconEdit size={20} />
            Edit
          </button>
          {/* Share Record Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsShareDropdownOpen((prev) => !prev)}
              className="bg-accent hover:bg-accent-hover hover:cursor-pointer inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors"
              aria-expanded={isShareDropdownOpen}
            >
              <IconShare size={20} />
              <span>Share Record</span>
              <IconSelector size={21} />
            </button>

            {isShareDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-56 rounded-md bg-white border border-neutral-200 shadow-sm p-1 z-20">
                <button
                  onClick={() => {
                    setIsShareDropdownOpen(false);
                    setIsQuickShareOpen(true);
                  }}
                  className="w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors"
                >
                  <IconLink size={20} className="mt-0.5 shrink-0" />
                  <div>
                    <div className="font-medium text-zinc-900 tracking-tight">
                      Share via QR or Link
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setIsShareDropdownOpen(false);
                    setIsGrantVetOpen(true);
                  }}
                  className="w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors"
                >
                  <IconStethoscope
                    size={20}
                    className="mt-0.5 text-zinc-500 shrink-0"
                  />
                  <div>
                    <div className="font-medium text-zinc-900 tracking-tight">
                      Manage Vet Access
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>
          <button className="bg-off-white hover:cursor-pointer border border-neutral-200 text-zinc-700 inline-flex items-center gap-2 rounded-md px-2 py-2 font-medium hover:bg-neutral-100 transition-colors">
            <IconDotsVertical size={20} />
          </button>
        </div>
      </header>
      <PetStats pet={pet} />
    </>
  );
};
