import { IconUser } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { SharedPetDto } from "../types/sharing.types";

interface SharedPetCardGridProps {
  pet: SharedPetDto;
}

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

/**
 * Card component that displays information about a shared pet in a grid layout,
 * including its photo, name, breed, animal type, and owner.
 *
 * @param param0 The props for the component.
 * @returns the rendered SharedPetCardGrid component.
 */
export const SharedPetCardGrid = ({ pet }: SharedPetCardGridProps) => {
  return (
    <Link
      className="group flex flex-col border-neutral-200 rounded-md"
      to={`${pet.petId._id}`}
    >
      <div className="relative h-40 bg-accent rounded-md rounded-b-none">
        <img
          src={pet.petId.photoUrl || "/src/assets/cat.jpg"}
          alt={pet.petId.name}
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

      <article className="py-2">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold leading-none">
            {pet.petId.name}
          </h2>

          <div className="flex items-center gap-1.5 text-sm text-zinc-500">
            <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
              <img
                src={`https://ui-avatars.com/api/?name=${pet.petId.userId.firstName}+${pet.petId.userId.lastName}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
                alt={pet.petId.userId.firstName}
                className="h-full w-full object-cover"
              />
            </div>

            <span>
              {pet.petId.userId.firstName}
              {pet.petId.userId.lastName}
            </span>
          </div>
        </div>

        <p className="text-zinc-500 leading-relaxed mb-0.5">
          {pet.petId.breed}
        </p>

        <p className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm">
          {pet.petId.species}
        </p>
      </article>
    </Link>
  );
};
