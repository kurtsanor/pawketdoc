import { type LayoutMode } from "@/shared/components/list-grid";
import { useState } from "react";
import { PetFormModal } from "../components/modals/pet-form-modal";
import { Header } from "@/shared/components/header";
import { PetToolbar } from "../components/pet-toolbar";
import { PetGrid } from "../components/pet-grid";
import { PetList } from "../components/pet-list";

/**
 * Renders the pets page with a header, toolbar, and grid of pet cards.
 * @returns The pets page component.
 */
export const PetsPage = () => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("grid");
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        <Header
          title="Pets"
          subtitle="All your furry family members, all in one place."
        />
        <PetToolbar
          layoutMode={layoutMode}
          setLayoutMode={setLayoutMode}
          setIsPetModalOpen={setIsPetModalOpen}
        />
        {
          layoutMode == "grid"
          ? (<PetGrid />)
          : (<PetList />)
        }
      </div>
      {isPetModalOpen && (
        <PetFormModal
          isOpen={isPetModalOpen}
          onClose={() => setIsPetModalOpen(false)}
        />
      )}
    </div>
  );
};
