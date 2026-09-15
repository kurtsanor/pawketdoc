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
  return (
    <Link
      className="group w-full border-neutral-200 rounded-md"
      to={`${pet.petId._id}`}
    >
      <article className="flex items-center gap-x-5 py-2">
        <div className="relative h-10 w-20 flex-none overflow-hidden rounded-md bg-accent">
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

        <h2 className="flex-1 text-lg font-semibold">{pet.petId.name}</h2>

        <p className="flex-1 text-zinc-500">{pet.petId.breed}</p>

        <div className="flex flex-1 items-center gap-1.5 text-sm text-zinc-500">
          <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(pet.petId.userId.firstName + " " + pet.petId.userId.lastName)}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
              alt={pet.petId.userId.firstName}
              className="h-full w-full object-cover"
            />
          </div>

          <span className="truncate">
            {pet.petId.userId.firstName} {pet.petId.userId.lastName}
          </span>
        </div>

        <p className="flex w-20 items-center justify-center rounded-full bg-neutral-200 px-4 py-0.5 text-center text-sm font-semibold">
          {pet.petId.species}
        </p>
      </article>
    </Link>
  );
};
