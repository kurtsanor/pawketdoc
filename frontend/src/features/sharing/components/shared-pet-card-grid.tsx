import { IconUser } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { SharedPet } from "../pages/shared-with-me";

interface SharedPetCardGridProps {
  pet: SharedPet;
}

/**
 * Card component that displays information about a shared pet in a grid layout,
 * including its photo, name, breed, animal type, and owner.
 *
 * @param param0 The props for the component.
 * @returns the rendered SharedPetCardGrid component.
 */
export const SharedPetCardGrid = ({ pet }: SharedPetCardGridProps) => {
  return (
    <Link className="group flex flex-col rounded-md" to={`${pet.id}`}>
      <div className="relative h-40 bg-accent rounded-md rounded-b-none">
        <img
          src={pet.photoUrl || "/src/assets/cat.jpg"}
          alt={pet.name}
          className="
            absolute inset-0
            w-full h-full
            object-cover
            rounded-md rounded-b-none
            transition-transform duration-150 ease-out
            group-hover:translate-x-1 group-hover:-translate-y-1
          "
        />
      </div>

      <article className="py-1">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{pet.name}</h2>
          <span className="flex items-center gap-1 text-zinc-500">
            <IconUser size={15} />
            {pet.ownerName}
          </span>
        </div>

        <p className="text-zinc-500">{pet.breed}</p>

        <p className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm first-letter:uppercase">
          {pet.species}
        </p>
      </article>
    </Link>
  );
};
