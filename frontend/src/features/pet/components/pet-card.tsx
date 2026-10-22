import { Link } from "react-router-dom";
import type { Pet } from "../types/pet.types";

interface PetCardProps {
  pet: Pet;
}

/**
 * This component represents a card displaying information about a pet.
 * @returns The pet card component.
 */
export const PetCard = ({ pet }: PetCardProps) => {
  return (
    <Link
      className="group flex flex-col overflow-hidden rounded-xl border-2 border-neutral-300 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      to={pet._id}
    >
      <div className="relative h-40 bg-accent">
        <img
          src={pet.photoUrl || "/pet-placeholder.svg"}
          alt="Pet"
          className="
            absolute inset-0
            w-full h-full
            object-cover
            transition-transform duration-200 ease-out
            group-hover:scale-[1.03]
          "
        />
      </div>

      <article className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="text-lg font-semibold leading-none truncate">
          {pet.name}
        </h2>
        <p className="text-zinc-500 leading-relaxed mb-0.5 truncate">
          {pet.breed}
        </p>
        <p className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm">
          {pet.species}
        </p>
      </article>
    </Link>
  );
};
