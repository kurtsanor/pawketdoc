import {
  IconEdit,
  IconShare,
  IconChevronDown,
  IconLink,
  IconStethoscope,
  IconTrash
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { PetStats } from "./pet-stats";
import type { Pet } from "../types/pet.types";
import { ConfirmationBox } from "@/features/sharing/components/modals/confirmation-box";
import { useDeletePet } from "../hooks/useDeletePet";
import { useNavigate, useParams } from "react-router-dom";

interface OverviewHeaderProps {
  pet: Pet;
  whenPetDeleted: () => void;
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
  whenPetDeleted,
  setIsQuickShareOpen,
  setIsGrantVetOpen,
  setIsEditModalOpen,
}: OverviewHeaderProps) => {
  const [isShareDropdownOpen, setIsShareDropdownOpen] = useState(false);
  const [isDeleteConfirmationVisible, setDelectConfirmationVisible] = useState(false);

  const { mutateAsync : deletePet, isSuccess } = useDeletePet()

  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (isSuccess) {
      whenPetDeleted()
    }
  }, [isSuccess])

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
      {isDeleteConfirmationVisible && (
        <ConfirmationBox
          title={`You'll remove ${pet.name} from your list!`} content={"Do you want to proceed?"} choiceTitles={"yesNoReverse"}
          whenAccepted={() => {
            deletePet(pet._id)
          }}
          setDialogVisibility={setDelectConfirmationVisible} 
        />
      )}

      <header className="flex items-start justify-between">
        <div className="flex gap-4">
          <img
            src={pet.photoUrl || "/src/assets/cat.jpg"}
            alt="Pet"
            className="w-25 h-16 object-cover rounded-md"
          />
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold tracking-tight">{pet?.name}</h1>
            <p className="text-zinc-500 text-xl">{pet?.breed}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="bg-white border border-neutral-200 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors"
          >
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
                    <div className="font-medium text-zinc-900">Quick share</div>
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

          <button
            onClick={() => setDelectConfirmationVisible(true)}
            className="group bg-red-300 border border-neutral-200 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-red-400 transition-colors"
          >
            <IconTrash size="20" className="transition-colors group-hover:text-white" />
          </button>
        </div>
      </header>
      <PetStats pet={pet} />
    </>
  );
};
