import ListGrid, { type LayoutMode } from "@/shared/components/list-grid";
import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PetFormModal } from "../components/modals/pet-form-modal";

export const PetsPage = () => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("grid");
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        <h1 className="text-3xl font-bold">My Pets</h1>
        <p className="text-lg">Manage your pets' information and records.</p>
        <div className="flex justify-between items-center mt-5">
          <div className="relative max-w-xs w-full">
            {/* Search Icon Container */}
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            {/* Input Field */}
            <input
              type="text"
              className="border border-gray-200 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-hover w-full"
              placeholder="Search pets"
            />
          </div>
          <div className="flex items-center gap-2">
            <ListGrid mode={layoutMode} onChange={setLayoutMode} />
            <button
              onClick={() => setIsPetModalOpen(true)}
              className="bg-accent hover:bg-accent-hover text-white py-2 px-4 rounded-md font-medium transition-colors"
            >
              New Pet
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-5">
          <PetCard />
          <PetCard />
          <PetCard />
          <PetCard />
          <PetCard />
          <PetCard />
        </div>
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

const PetCard = () => {
  return (
    <Link
      className="flex flex-col border border-neutral-200 rounded-md hover:shadow-sm"
      to="1"
    >
      <img
        src="src/assets/cat.jpg"
        alt="Pet"
        className="w-full h-40 object-cover rounded-md rounded-b-none"
      />
      <article className="p-2">
        <h2 className="text-lg font-semibold">Mikado</h2>
        <p className="text-sm text-zinc-500">British Shorthair</p>
      </article>
    </Link>
  );
};
