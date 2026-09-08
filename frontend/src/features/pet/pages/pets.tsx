import { type LayoutMode } from "@/shared/components/list-grid";
import { useEffect, useState } from "react";
import { PetFormModal } from "../components/modals/pet-form-modal";
import { Header } from "@/shared/components/header";
import { PetToolbar } from "../components/pet-toolbar";
import { PetGrid } from "../components/pet-grid";
import { PetList } from "../components/pet-list";
import { usePets } from "../hooks/usePets";
import type { Pet } from "../types/pet.types";
import { IconChevronDown } from "@tabler/icons-react";

const LOCAL_STORE_PETS_SEARCHVIEW_LAYOUT = "pawketdoc:pets.search_view.layout";

/**
 * Renders the pets page with a header, toolbar, and grid of pet cards.
 * @returns The pets page component.
 */
export const PetsPage = () => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(
    (localStorage.getItem(LOCAL_STORE_PETS_SEARCHVIEW_LAYOUT) as LayoutMode) ??
      "grid",
  );
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);

  const [delayedNameSearchQuery, delayNameSearchQuery] = useState("");
  const [activeNameSearchQuery, applyNameSearchQuery] = useState("");

  const {
    data: searchResults,
    isLoading: searchPending,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePets({
    // TODO: Advanced options needed. Maybe a small modal is needed with a button to it.
    name: activeNameSearchQuery,

    // nameMatching : ??? <- This should, design-wise, allow advanced name matching using regex, but there is no front-end function as of writing.
  });

  const pets =
    searchResults?.pages.flatMap((page) => page.data?.pets ?? []) ?? [];

  useEffect(() => {
    localStorage.setItem(LOCAL_STORE_PETS_SEARCHVIEW_LAYOUT, layoutMode);
  }, [layoutMode]);

  // Debounce here or reckless typing is a poor man's DDoS attack against
  // the database.
  useEffect(() => {
    const delayUntilQuery = setTimeout(() => {
      applyNameSearchQuery(delayedNameSearchQuery);
    }, 500);
    return () => clearTimeout(delayUntilQuery);
  }, [delayedNameSearchQuery]);

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="Pets"
          subtitle="All your furry family members, all in one place."
        />
        <PetToolbar
          layoutMode={layoutMode}
          setLayoutMode={setLayoutMode}
          setIsPetModalOpen={setIsPetModalOpen}
          applyNameSearchQuery={delayNameSearchQuery}
        />
        {
          // TODO: Make a basic <PetNotFoundState> only visible while the search query is being processed,
          // and <PetSearchingState> when the search yearned no results. Do not remove existing code below,
          // simply logically move it so it appears on successful queries.
          layoutMode == "grid" ? (
            <PetGrid queryPending={searchPending} queryResults={pets} />
          ) : (
            <PetList queryPending={searchPending} queryResults={pets} />
          )
        }
        {/* Divider with pagination */}
        {hasNextPage && (
          <div className="flex items-center">
            <div className="border-t h-px border-neutral-200 flex-1" />
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="rounded-full items-center inline-flex gap-2 py-1.5 hover:cursor-pointer text-accent px-4 hover:bg-neutral-200 font-semibold mx-2 tracking-tight"
            >
              Show more
              <IconChevronDown size={16} />
            </button>
            <div className="border-t h-px border-neutral-200 flex-1" />
          </div>
        )}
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
