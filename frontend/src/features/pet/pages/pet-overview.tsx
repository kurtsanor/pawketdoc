import { useState } from "react";
import QuickShareModal from "../../sharing/components/modals/quick-share-modal";
import GrantAccessModal from "../../sharing/components/modals/grant-access-modal";
import { OverviewHeader } from "../components/overview-header";
import { DetailsGrid } from "../components/details-grid";
import { useNavigate, useRouteLoaderData } from "react-router-dom";
import type { Pet } from "../types/pet.types";
import type { ApiResponse } from "@/shared/types/api-response";
import { PetFormModal } from "../components/modals/pet-form-modal";

type PetOverviewPageProps = {
  isShared: boolean;
};

/**
 * Renders the overview page for a pet.
 * @returns The rendered pet overview page.
 */
export const PetOverviewPage = ({ isShared }: PetOverviewPageProps) => {
  const navigate = useNavigate();
  const dataId = isShared ? "shared-pet-detail" : "pet-detail";
  const result = useRouteLoaderData(dataId) as ApiResponse<Pet>;

  const [isQuickShareOpen, setIsQuickShareOpen] = useState(false);
  const [isGrantVetOpen, setIsGrantVetOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const exitCurrentPage = () => {
    navigate("..", { replace: true });
  };

  return (
    <div className="flex w-full max-w-6xl flex-col p-6 gap-4">
      <div className="flex w-full flex-col gap-8 rounded-md">
        {/* Header */}
        <OverviewHeader
          pet={result.data!}
          whenPetDeleted={exitCurrentPage}
          setIsQuickShareOpen={setIsQuickShareOpen}
          setIsGrantVetOpen={setIsGrantVetOpen}
          setIsEditModalOpen={setIsEditModalOpen}
          isReadOnly={isShared}
        />
      </div>

      {/* Basic Details Section */}
      <div className="flex-1">
        <h2 className="flex-1 text-xl font-semibold tracking-tight mb-1 truncate">
          {`About ${result.data?.name}`}
        </h2>
        <div className="rounded-md border-zinc-200 bg-white p-4 border">
          <DetailsGrid pet={result.data!} />
        </div>
      </div>

      {/* Biography */}
      <div className="flex-1">
        <h2 className="text-xl font-semibold mb-1 tracking-tight">Bio</h2>
        <article className="border border-neutral-200 p-4 rounded-md">
          <p className="text-zinc-500">{result.data?.biography}</p>
        </article>
      </div>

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
