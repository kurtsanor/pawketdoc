import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { ToggleableDisplay } from "../components/toggleable-display";
import { Header } from "@/shared/components/header";

export interface SharedPet {
  id: string;
  name: string;
  species: "Dog" | "Cat";
  breed: string;
  photoUrl?: string;
  ownerName: string;
  sharedOn: string;
}

const MOCK_PETS: SharedPet[] = [
  {
    id: "1",
    name: "Mikado",
    species: "Cat",
    breed: "British Shorthair",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Anna Reyes",
    sharedOn: "2025-08-05",
  },
  {
    id: "2",
    name: "Bella",
    species: "Dog",
    breed: "Golden Retriever",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Mark Santos",
    sharedOn: "2025-08-02",
  },
  {
    id: "3",
    name: "Luna",
    species: "Cat",
    breed: "Siamese",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Jen Cruz",
    sharedOn: "2025-07-29",
  },
  {
    id: "4",
    name: "Max",
    species: "Dog",
    breed: "Labrador",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Paul Dizon",
    sharedOn: "2025-07-20",
  },
  {
    id: "5",
    name: "Charlie",
    species: "Dog",
    breed: "Beagle",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Liza Tan",
    sharedOn: "2025-07-15",
  },
  {
    id: "6",
    name: "Simba",
    species: "Cat",
    breed: "Persian",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Kim Lopez",
    sharedOn: "2025-07-10",
  },
];

/**
 * The SharedWithMePage component renders a page displaying pets whose health records have been shared with the vet.
 * @returns The rendered component.
 */
export const SharedWithMePage = () => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("grid");
  const [search, setSearch] = useState("");

  const filteredPets = MOCK_PETS.filter(
    (pet) =>
      pet.name.toLowerCase().includes(search.toLowerCase()) ||
      pet.breed.toLowerCase().includes(search.toLowerCase()) ||
      pet.ownerName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="Shared with me"
          subtitle="Here are the pets that have been shared with you for review."
        />

        <div className="flex justify-between items-center mt-5">
          <div className="relative max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-neutral-200 rounded-md pl-10 py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 w-full"
              placeholder="Search pets"
            />
          </div>
          <div className="flex items-center gap-2">
            <ListGrid mode={layoutMode} onChange={setLayoutMode} />
          </div>
        </div>

        {filteredPets.length === 0 ? (
          <div className="mt-8 rounded-md border border-neutral-200 p-8 text-center text-zinc-500">
            No shared pets found. Adjust your search query.
          </div>
        ) : (
          <ToggleableDisplay
            layoutMode={layoutMode}
            filteredPets={filteredPets}
          />
        )}
      </div>
    </div>
  );
};
