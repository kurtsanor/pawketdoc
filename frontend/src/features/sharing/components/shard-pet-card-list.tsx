import { Link } from "react-router-dom";
import type { SharedPetDto } from "../types/sharing.types";

interface SharedPetCardListProps {
  pet: SharedPetDto;
}

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

/**
 * Card component that displays information about a shared pet in a list layout,
 * including its photo, name, breed, species, and owner.
 *
 * @param param0 The props for the component.
 * @returns The rendered SharedPetCardList component.
 */
export const SharedPetCardList = ({ pet }: SharedPetCardListProps) => {
  const owner = pet.petId.userId;
  const ownerName = owner
    ? `${owner.firstName} ${owner.lastName}`
    : "Unknown User";
  const backgroundColor =
    backgroundColors[Math.floor(Math.random() * backgroundColors.length)];

  return (
    <Link
      className="group block w-full rounded-lg border-2 border-neutral-300 bg-white px-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm"
      to={`${pet.petId._id}`}
    >
      <article className="flex items-center gap-3 border-b border-neutral-100 py-3 sm:gap-x-5 sm:py-2">
        <div className="relative h-14 w-14 flex-none overflow-hidden rounded-md bg-accent sm:h-10 sm:w-20">
          <img
            src={pet.petId.photoUrl || "/src/assets/cat.jpg"}
            alt={pet.petId.name}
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

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold sm:text-lg">
            {pet.petId.name}
          </h2>
          <p className="truncate text-sm text-zinc-500 sm:hidden">
            {pet.petId.breed}
          </p>
        </div>

        <p className="hidden min-w-0 flex-1 truncate text-zinc-500 sm:block">
          {pet.petId.breed}
        </p>

        <div className="hidden min-w-0 flex-1 items-center gap-1.5 text-sm text-zinc-500 sm:flex">
          <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(ownerName)}&background=${backgroundColor}&color=fff&size=32`}
              alt={ownerName}
              className="h-full w-full object-cover"
            />
          </div>

          <span className="truncate">{ownerName}</span>
        </div>

        <p className="w-fit shrink-0 rounded-full bg-neutral-200 px-2.5 py-0.5 text-center text-xs font-semibold sm:w-20 sm:px-4 sm:text-sm">
          {pet.petId.species}
        </p>
      </article>
    </Link>
  );
};
