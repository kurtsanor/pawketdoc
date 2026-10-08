import ListGrid from "@/shared/components/list-grid";
import { Spinner } from "@/shared/components/spinner";
import { IconDownload, IconPlus, IconSearch } from "@tabler/icons-react";
import { useExportPetData } from "@/features/export/hooks/useExportPetData";

interface PetToolbarProps {
  layoutMode: "grid" | "list";
  setLayoutMode: (mode: "grid" | "list") => void;
  setIsPetModalOpen: (isOpen: boolean) => void;
  applyNameSearchQuery: (searchQuery: string) => void;
}

/**
 * Component that renders the pet toolbar with search, layout toggle, and new pet button.
 * @param param0 The props for the pet toolbar.
 * @returns The pet toolbar component.
 */
export const PetToolbar = ({
  layoutMode,
  setLayoutMode,
  setIsPetModalOpen,
  applyNameSearchQuery,
}: PetToolbarProps) => {
  const exportPetData = useExportPetData();

  return (
    <div className="flex gap-2 justify-between items-center mt-5">
      <div className="relative max-w-xs w-full">
        {/* Search Icon Container */}
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <IconSearch className="h-5 w-5 text-gray-400" />
        </div>
        {/* Input Field */}
        <input
          type="text"
          className="border border-neutral-300 rounded-md pl-10 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 w-full"
          placeholder="Search pets"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            applyNameSearchQuery(e.target.value)
          }
        />
      </div>
      <div className="flex items-center gap-2">
        <ListGrid mode={layoutMode} onChange={setLayoutMode} />
        <button
          onClick={() => exportPetData.mutate()}
          disabled={exportPetData.isPending}
          className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {
            exportPetData.isPending
              ? (<>
                <Spinner />
                <span className="hidden lg:inline">Exporting...</span>
              </>)
              : (<>
                <IconDownload size={24} />
                <span className="hidden lg:inline">Export data</span>
              </>)
          }
        </button>
        <button
          onClick={() => setIsPetModalOpen(true)}
          className="bg-accent hover:bg-accent-hover text-white py-2 px-4 rounded-md font-medium transition-colors border"
        >
          <span className="hidden min-[950px]:inline">New Pet</span>
          <IconPlus className="hidden max-[950px]:inline" />
        </button>
      </div>
    </div>
  );
};
