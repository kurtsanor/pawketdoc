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
      className="group w-full border-neutral-200 rounded-md"
      to={pet._id}
    >
      <article className="flex items-center gap-x-5 py-2">
        <div className="flex-none w-20 relative h-10 bg-accent rounded-md">
            <img
            src={pet.photoUrl || "src/assets/cat.jpg"}
            alt="Pet"
            className="
                absolute inset-0
                w-full h-full
                object-cover
                rounded-md
                transition-transform duration-150 ease-out
                group-hover:translate-x-1 group-hover:-translate-y-1
            "
            />
        </div>
        <h2 className="flex-1 text-lg font-semibold truncate">{pet.name}</h2>
        <p className="hidden min-[800px]:block flex-1 text-zinc-500 truncate">{pet.breed}</p>
        <p className="hidden min-[650px]:block fw-20 rounded-full bg-neutral-200 px-4 py-0.5 font-semibold text-center text-sm">
          {pet.species}
        </p>
      </article>
    </Link>
  );
};
