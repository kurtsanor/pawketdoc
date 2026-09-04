import { useState } from "react";
import QuickShareModal from "../../sharing/components/modals/quick-share-modal";
import GrantAccessModal from "../../sharing/components/modals/grant-access-modal";
import { OverviewHeader } from "../components/overview-header";
import { DetailsGrid } from "../components/details-grid";
import { useRouteLoaderData } from "react-router-dom";
import type { Pet } from "../types/pet.types";
import type { ApiResponse } from "@/shared/types/api-response";
import { PetFormModal } from "../components/modals/pet-form-modal";

/**
 * Renders the overview page for a pet.
 * @returns The rendered pet overview page.
 */
export const PetOverviewPage = () => {
  const result = useRouteLoaderData("pet-detail") as ApiResponse<Pet>;

  const [isQuickShareOpen, setIsQuickShareOpen] = useState(false);
  const [isGrantVetOpen, setIsGrantVetOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  console.log(result.data);

  return (
    <div className="flex flex-col w-full max-w-6xl p-6 gap-5">
      <div className="flex flex-col gap-8 rounded-md">
        {/* Header */}
        <OverviewHeader
          pet={result.data!}
          setIsQuickShareOpen={setIsQuickShareOpen}
          setIsGrantVetOpen={setIsGrantVetOpen}
          setIsEditModalOpen={setIsEditModalOpen}
        />
      </div>

      {/* Basic Details Section */}
      <div className="rounded-md border border-zinc-200 bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900 tracking-tight">
            Basic Details
          </h2>
        </div>
        <DetailsGrid pet={result.data!} />
      </div>

      {/* Biography */}
      <article className="border border-neutral-200 p-4 rounded-md">
        <h2 className="text-xl font-semibold mb-2 tracking-tight">Biography</h2>
        <p className="text-zinc-500">{result.data?.biography}</p>
      </article>

      {/* Modals */}
      {isEditModalOpen && (
        <PetFormModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          pet={result.data!}
        />
      )}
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
