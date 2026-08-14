import { IconEye, IconUser } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { SharedPet } from "../pages/shared-with-me";

interface SharedPetCardListProps {
  pet: SharedPet;
}

/**
 * Card component that displays information about a shared pet in a list layout, including its photo, name, breed, species, and owner.
 * @param param0 The props for the component.
 * @returns The rendered SharedPetCardList component.
 */
export const SharedPetCardList = ({ pet }: SharedPetCardListProps) => {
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
