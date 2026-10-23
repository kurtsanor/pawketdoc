import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import { IconChevronDown, IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { ToggleableDisplay } from "../components/toggleable-display";
import { Header } from "@/shared/components/header";
import { useSharedPets } from "../hooks/useSharedPets";


/**
 * The SharedWithMePage component renders a page displaying pets whose health records have been shared with the vet.
 * @returns The rendered component.
 */
export const SharedWithMePage = () => {
  const {
    data: results,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useSharedPets();
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("grid");

  const [search, setSearch] = useState("");

  const pets = results?.pages.flatMap((page) => page.data?.results ?? []) ?? [];

  useEffect(() => {
      if (search.trim() && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }, [
      search,
      hasNextPage,
      isFetchingNextPage,
      fetchNextPage,
    ]);

  const filteredPets = pets.filter((item) => {
    const query = search.trim().toLowerCase();

    if (!query) return true;

    return [
      item.petId.name,
      item.petId.species,
      item.petId.breed,
      item.petId.userId?.firstName,
      item.petId.userId?.lastName,
    ].some((value) => value?.toLowerCase().includes(query));
  });

  if (isLoading) {
    return <div className="flex w-full justify-center">Loading...</div>;
  }

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-4 sm:p-6">
        <Header
          title="Shared with me"
          subtitle="Here are the pets that have been shared with you for review."
        />

        <div className="mt-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="border border-neutral-200 rounded-md pl-10 py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 w-full"
              placeholder="Search pets"
            />
          </div>
          <div className="flex items-center justify-between gap-2 sm:justify-start">
            <ListGrid mode={layoutMode} onChange={setLayoutMode} />
          </div>
        </div>

        {filteredPets.length === 0 ? (
          <div className="mt-8 rounded-md border border-neutral-200 p-8 text-center text-zinc-500">
            No shared pets found. Adjust your search query.
          </div>
        ) : (
          <ToggleableDisplay layoutMode={layoutMode} filteredPets={filteredPets} />
        )}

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
    </div>
  );
};
