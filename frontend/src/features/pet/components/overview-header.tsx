import {
  IconEdit,
  IconLink,
  IconStethoscope,
  IconDotsVertical,
  IconSelector,
  IconTrash,
  IconShare2,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { PetStats } from "./pet-stats";
import type { Pet } from "../types/pet.types";
import { ConfirmationBox } from "@/features/sharing/components/modals/confirmation-box";
import { useDeletePet } from "../hooks/useDeletePet";

interface OverviewHeaderProps {
  pet: Pet;
  whenPetDeleted: () => void;
  setIsQuickShareOpen: (isOpen: boolean) => void;
  setIsGrantVetOpen: (isOpen: boolean) => void;
  setIsEditModalOpen: (isOpen: boolean) => void;
  isReadOnly?: boolean;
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
  isReadOnly,
}: OverviewHeaderProps) => {
  const [isShareDropdownOpen, setIsShareDropdownOpen] = useState(false);
  const [isActionsDropdownOpen, setIsActionsDropdownOpen] = useState(false);
  const [isDeleteConfirmationVisible, setDelectConfirmationVisible] =
    useState(false);

  const { mutateAsync: deletePet, isSuccess } = useDeletePet();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const actionsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isSuccess) {
      whenPetDeleted();
    }
  }, [isSuccess]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsShareDropdownOpen(false);
      }
      if (
        actionsDropdownRef.current &&
        !actionsDropdownRef.current.contains(event.target as Node)
      ) {
        setIsActionsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {isDeleteConfirmationVisible && (
        <ConfirmationBox
          title={`You'll remove ${pet.name} from your list!`}
          content={"Do you want to proceed?"}
          choiceTitles={"yesNoReverse"}
          whenAccepted={() => {
            deletePet(pet._id);
          }}
          setDialogVisibility={setDelectConfirmationVisible}
        />
      )}

      <header className="flex flex-col gap-4 xl:gap-0 xl:flex-row items-start justify-between">
        <div className="flex min-w-0 max-w-full flex-1 gap-4 xl:pr-8">
          <img
            src={pet.photoUrl || "/src/assets/cat.jpg"}
            alt="Pet"
            className="w-25 h-16 object-cover rounded-md"
          />
          <div className="flex min-w-0 flex-1 flex-col justify-center max-w-full">
            <span className="max-w-full text-3xl font-bold tracking-tight leading-none truncate min-w-0">
              {pet?.name}
            </span>
            <p className="text-zinc-500 text-lg leading-none mt-1 tracking-tight truncate min-w-0">
              {pet?.breed}
            </p>
          </div>
        </div>

        {!isReadOnly && (
          <div className="flex gap-1">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="bg-off-white border hover:cursor-pointer border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
            >
              <IconEdit size={20} />
              <span className="hidden lg:inline">Edit</span>
            </button>
            {/* Share Record Dropdown */}
            <div className="flex-1 relative max-h-full" ref={dropdownRef}>
              <button
                onClick={() => setIsShareDropdownOpen((prev) => !prev)}
                className="h-full bg-accent hover:bg-accent-hover hover:cursor-pointer inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                aria-expanded={isShareDropdownOpen}
              >
                <IconShare2 size={20} />
                <span className="hidden lg:inline">Share Record</span>
                <IconSelector size={21} />
              </button>

              {isShareDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-56 rounded-md bg-white border border-neutral-300 shadow-sm p-1 z-20">
                  <button
                    onClick={() => {
                      setIsShareDropdownOpen(false);
                      setIsQuickShareOpen(true);
                    }}
                    className="w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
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
                    className="w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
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
            <div className="relative" ref={actionsDropdownRef}>
              <button
                onClick={() => {
                  setIsActionsDropdownOpen((prev) => !prev);
                  setIsShareDropdownOpen(false);
                }}
                className="bg-off-white hover:cursor-pointer h-full border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-2 py-2 font-medium hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                aria-expanded={isActionsDropdownOpen}
                aria-label="More pet actions"
              >
                <IconDotsVertical size={20} />
              </button>

              {isActionsDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-48 rounded-md bg-white border border-neutral-300 shadow-sm p-1 z-20">
                  <button
                    onClick={() => {
                      setIsActionsDropdownOpen(false);
                      setDelectConfirmationVisible(true);
                    }}
                    className="w-full hover:cursor-pointer text-left p-2 text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  >
                    <IconTrash size={20} className="shrink-0" />
                    <span className="font-medium">Delete Pet</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
      <PetStats pet={pet} />
    </>
  );
};
