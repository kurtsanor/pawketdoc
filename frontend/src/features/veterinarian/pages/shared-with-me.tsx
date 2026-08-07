import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import { IconSearch, IconEye, IconUser } from "@tabler/icons-react";
import { useState } from "react";
import { Link } from "react-router-dom";

interface SharedPet {
  id: string;
  name: string;
  species: "dog" | "cat";
  breed: string;
  photoUrl?: string;
  ownerName: string;
  sharedOn: string;
}

const MOCK_PETS: SharedPet[] = [
  {
    id: "1",
    name: "Mikado",
    species: "cat",
    breed: "British Shorthair",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Anna Reyes",
    sharedOn: "2025-08-05",
  },
  {
    id: "2",
    name: "Bella",
    species: "dog",
    breed: "Golden Retriever",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Mark Santos",
    sharedOn: "2025-08-02",
  },
  {
    id: "3",
    name: "Luna",
    species: "cat",
    breed: "Siamese",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Jen Cruz",
    sharedOn: "2025-07-29",
  },
  {
    id: "4",
    name: "Max",
    species: "dog",
    breed: "Labrador",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Paul Dizon",
    sharedOn: "2025-07-20",
  },
  {
    id: "5",
    name: "Charlie",
    species: "dog",
    breed: "Beagle",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Liza Tan",
    sharedOn: "2025-07-15",
  },
  {
    id: "6",
    name: "Simba",
    species: "cat",
    breed: "Persian",
    photoUrl: "/src/assets/cat.jpg",
    ownerName: "Kim Lopez",
    sharedOn: "2025-07-10",
  },
];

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
      <div className="w-full max-w-5xl p-4">
        <h1 className="text-3xl font-bold">Shared with me</h1>
        <p className="text-lg">
          Pets whose health records have been shared with you for review.
        </p>

        <div className="flex justify-between items-center mt-5">
          <div className="relative max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-200 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-hover w-full"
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
          <div
            className={`mt-5 ${
              layoutMode === "grid"
                ? "grid grid-cols-3 gap-4"
                : "flex flex-col gap-3"
            }`}
          >
            {filteredPets.map((pet) =>
              layoutMode === "grid" ? (
                <SharedPetCardGrid key={pet.id} pet={pet} />
              ) : (
                <SharedPetCardList key={pet.id} pet={pet} />
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const SharedPetCardGrid = ({ pet }: { pet: SharedPet }) => {
  return (
    <Link
      className="flex flex-col border border-neutral-200 rounded-md overflow-hidden"
      to={`${pet.id}`}
    >
      <div className="relative">
        <img
          src={pet.photoUrl || "/src/assets/cat.jpg"}
          alt={pet.name}
          className="w-full h-40 object-cover"
        />
      </div>
      <article className="p-2">
        <h2 className="text-lg font-semibold">{pet.name}</h2>
        <p className="text-sm text-zinc-500">{pet.breed}</p>
        <span className="inline-flex mt-1 text-xs text-zinc-400 items-center gap-1">
          <IconUser size={14} />
          {pet.ownerName}
        </span>
      </article>
    </Link>
  );
};

const SharedPetCardList = ({ pet }: { pet: SharedPet }) => {
  return (
    <Link
      className="flex items-center gap-3 border border-neutral-200 rounded-md p-3"
      to={`${pet.id}`}
    >
      <img
        src={pet.photoUrl || "/src/assets/cat.jpg"}
        alt={pet.name}
        className="h-16 w-16 rounded-md object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">{pet.name}</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
            <IconEye size={12} />
            Shared
          </span>
        </div>
        <p className="text-sm text-zinc-500">
          {pet.breed} · {pet.species}
        </p>
        <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
          <IconUser size={14} />
          {pet.ownerName}
        </span>
      </div>
    </Link>
  );
};
