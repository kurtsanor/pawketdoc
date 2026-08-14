import { IconUser } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { SharedPet } from "../pages/shared-with-me";

interface SharedPetCardGridProps {
  pet: SharedPet;
}

/**
 * Card component that displays information about a shared pet in a grid layout, including its photo, name, breed, and owner.
 *
 * @param param0 The props for the component.
 * @returns the rendered SharedPetCardGrid component.
 */
export const SharedPetCardGrid = ({ pet }: SharedPetCardGridProps) => {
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
