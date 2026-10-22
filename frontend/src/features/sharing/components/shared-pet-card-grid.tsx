import { Link } from "react-router-dom";
import { userImages } from "@/shared/constants/user-images";
import type { SharedPetDto } from "../types/sharing.types";

interface SharedPetCardGridProps {
  pet: SharedPetDto;
}

/**
 * Card component that displays information about a shared pet in a grid layout,
 * including its photo, name, breed, animal type, and owner.
 *
 * @param param0 The props for the component.
 * @returns the rendered SharedPetCardGrid component.
 */
export const SharedPetCardGrid = ({ pet }: SharedPetCardGridProps) => {
  const userImage = userImages[Math.floor(Math.random() * userImages.length)];

  return (
    <Link
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border-2 border-neutral-300 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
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

      <article className="flex min-w-0 gap-2 py-2">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200">
          <img
            src={userImage}
            alt={pet.petId.userId?.firstName || "Anonymous User"}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0 flex flex-col">
          <h2 className="mb-1 mt-0.5 truncate text-lg font-semibold leading-none">
            {pet.petId.name}
          </h2>

          <div className="flex min-w-0 items-center text-zinc-500">
            <span className="truncate">
              {pet.petId.userId?.firstName || "Unknown"}{" "}
              {pet.petId.userId?.lastName || "User"}
            </span>
          </div>

          <p className="truncate text-zinc-500 leading-tight mb-0.5">
            {pet.petId.breed}
          </p>

          <p className="w-fit mt-1 rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm">
            {pet.petId.species}
          </p>
        </div>
      </article>
    </Link>
  );
};
