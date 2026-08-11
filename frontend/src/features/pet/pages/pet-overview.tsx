import { useState } from "react";
import QuickShareModal from "../../sharing/components/modals/quick-share-modal";
import GrantAccessModal from "../../sharing/components/modals/grant-access-modal";
import { OverviewHeader } from "../components/overview-header";
import { DetailsGrid } from "../components/details-grid";
import { PetStats } from "../components/pet-stats";

// Mock pet details
const pet = {
  name: "Mikado",
  breed: "British Shorthair",
  birthdate: "October 9, 2022",
  species: "Cat",
  gender: "Male",
  isNeutered: true,
  weight: "4.2 kg",
  bloodType: "DEA 1.1+",
  color: "Golden tabby",
  cityMunicipality: "Makati City, Metro Manila",
  biography:
    "Mikado is a friendly and curious cat who loves to play and explore.",
};

/**
 * Renders the overview page for a pet.
 * @returns The rendered pet overview page.
 */
export const PetOverviewPage = () => {
  const [isQuickShareOpen, setIsQuickShareOpen] = useState(false);
  const [isGrantVetOpen, setIsGrantVetOpen] = useState(false);

  return (
    <div className="flex flex-col w-full max-w-5xl p-8 gap-5">
      <div className="flex flex-col gap-8 rounded-md border border-neutral-200 p-4">
        {/* Header */}
        <OverviewHeader
          pet={pet}
          setIsQuickShareOpen={setIsQuickShareOpen}
          setIsGrantVetOpen={setIsGrantVetOpen}
        />
      </div>

      {/* Basic Details Section */}
      <div className="rounded-md border border-zinc-200 bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900">Basic Details</h2>
        </div>
        <DetailsGrid pet={pet as any} />
      </div>

      {/* Biography */}
      <article className="border border-neutral-200 p-4 rounded-md">
        <h2 className="text-xl font-bold mb-2">Biography</h2>
        <p className="text-zinc-500">{pet.biography}</p>
      </article>

      {/* Modals */}
      {isQuickShareOpen && (
        <QuickShareModal
          isOpen={isQuickShareOpen}
          onClose={() => setIsQuickShareOpen(false)}
        />
      )}
      {isGrantVetOpen && (
        <GrantAccessModal
          isOpen={isGrantVetOpen}
          onClose={() => setIsGrantVetOpen(false)}
        />
      )}
    </div>
  );
};
