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

  const [hasAcknowledgedDeletion, setHasAcknowledgedDeletion] =
  useState(false);

  return (
    <>
      {isDeleteConfirmationVisible && (
        <ConfirmationBox
          title={`You'll remove ${pet.name} from your list!`}
          content={
            <>
              <p>Do you want to proceed?</p>

              <label className="mt-4 flex items-start gap-2 text-sm text-zinc-700">
                <input
                  type="checkbox"
                  checked={hasAcknowledgedDeletion}
                  onChange={(e) =>
                    setHasAcknowledgedDeletion(e.target.checked)
                  }
                  className="mt-1"
                />

                <span>
                  I understand that pets with vet-verified records will be
                  deleted from my list, but their records will be retained.
                  See Section 5 of our{" "}
                  <a
                    href="/privacy#retention"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
            </>
          }
          choiceTitles={"yesNoReverse"}
          isAcceptDisabled={!hasAcknowledgedDeletion}
          whenAccepted={() => {
            if (!hasAcknowledgedDeletion) return;

            deletePet(pet._id);
            setHasAcknowledgedDeletion(false);
          }}
          setDialogVisibility={(visible) => {
            setDelectConfirmationVisible(visible);

            if (!visible) {
              setHasAcknowledgedDeletion(false);
            }
          }}
        />
      )}

      <header className="relative flex flex-col items-center gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-0">
        <div className="flex min-w-0 max-w-full flex-1 flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left xl:pr-8">
          <img
            src={pet.photoUrl || "/pet-placeholder.svg"}
            alt="Pet"
            className="aspect-[4/3] h-auto w-24 rounded-md object-cover sm:h-16 sm:w-25"
          />
          <div className="flex min-w-0 max-w-full flex-1 flex-col justify-center sm:items-start">
            <span className="max-w-full text-3xl font-bold tracking-tight leading-none truncate min-w-0">
              {pet?.name}
            </span>
            <p className="text-zinc-500 text-lg leading-none mt-1 tracking-tight truncate min-w-0">
              {pet?.breed}
            </p>
          </div>
        </div>

        {!isReadOnly && (
          <div className="flex w-full flex-col gap-2 xl:w-auto xl:flex-row xl:flex-nowrap">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="order-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-neutral-300 bg-off-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 xl:order-1 xl:w-auto"
            >
              <IconEdit size={20} />
              <span>Edit</span>
            </button>
            {/* Share Record Dropdown */}
            <div
              className="relative order-1 flex-1 max-h-full xl:order-2 xl:flex-none"
              ref={dropdownRef}
            >
              <button
                onClick={() => setIsShareDropdownOpen((prev) => !prev)}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:cursor-pointer hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 xl:w-auto"
                aria-expanded={isShareDropdownOpen}
              >
                <IconShare2 size={20} />
                <span>Share Record</span>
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
            <div
              className="absolute right-0 top-0 shrink-0 xl:static xl:order-3"
              ref={actionsDropdownRef}
            >
              <button
                onClick={() => {
                  setIsActionsDropdownOpen((prev) => !prev);
                  setIsShareDropdownOpen(false);
                }}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-300 bg-off-white px-2 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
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
