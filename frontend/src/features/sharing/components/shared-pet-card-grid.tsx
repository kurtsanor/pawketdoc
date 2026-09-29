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

      <article className="py-2 flex gap-2">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200">
          <img
            src={userImage}
            alt={pet.petId.userId?.firstName || "Unknown User"}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold leading-none mb-1 mt-0.5">
            {pet.petId.name}
          </h2>

          <div className="flex items-center text-zinc-500">
            <span>
              {pet.petId.userId?.firstName || "Unknown"}{" "}
              {pet.petId.userId?.lastName || "User"}
            </span>
          </div>

          <p className="text-zinc-500 leading-tight mb-0.5">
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
