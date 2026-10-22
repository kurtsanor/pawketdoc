import { Link } from "react-router-dom";
import type { Pet } from "../types/pet.types";

interface PetCardProps {
  pet: Pet;
}

/**
 * This component represents a card displaying information about a pet.
 * @returns The pet card component.
 */
export const PetListItem = ({ pet }: PetCardProps) => {
  return (
    <Link
      className="group block w-full rounded-lg border-2 border-neutral-300 bg-white px-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm"
      to={pet._id}
    >
      <article className="flex items-center gap-3 border-b border-neutral-100 py-3 sm:gap-x-5 sm:py-2">
        <div className="relative h-14 w-14 flex-none overflow-hidden rounded-md bg-accent sm:h-10 sm:w-20">
          <img
            src={pet.photoUrl || "/pet-placeholder.svg"}
            alt={pet.name}
            className="absolute inset-0 h-full w-full rounded-md object-cover transition-transform duration-150 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold sm:text-lg">
            {pet.name}
          </h2>
          <p className="truncate text-sm text-zinc-500 sm:hidden">
            {pet.breed}
          </p>
        </div>
        <p className="hidden min-w-0 flex-1 truncate text-zinc-500 sm:block">
          {pet.breed}
        </p>
        <p className="w-fit shrink-0 rounded-full bg-neutral-200 px-2.5 py-0.5 text-center text-xs font-semibold sm:px-4 sm:text-sm">
          {pet.species}
        </p>
      </article>
    </Link>
  );
};
