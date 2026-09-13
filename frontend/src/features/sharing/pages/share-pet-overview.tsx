import { DetailsGrid } from "@/features/pet/components/details-grid";
import { PetStats } from "@/features/pet/components/pet-stats";
import type { Pet } from "@/features/pet/types/pet.types";

const pet: Pet = {
  _id: "shared-mikado",
  name: "Mikado",
  species: "Cat",
  breed: "British Shorthair",
  birthdate: new Date("2022-05-10"),
  gender: "Male",
  photoUrl: "/src/assets/cat.jpg",
  biography:
    "Mikado is a friendly and curious cat who loves to play and explore.",
  isNeutered: true,
  userId: "shared-owner",
  createdAt: "2025-03-08T00:00:00.000Z",
  updatedAt: "2025-03-10T00:00:00.000Z",
};

export const SharePetOverviewPage = () => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PetStats pet={pet} />
      <div>
        <h2 className="mb-1 text-xl font-semibold tracking-tight">
          About {pet.name}
        </h2>
        <div className="rounded-md border border-zinc-200 bg-white p-4">
          <DetailsGrid pet={pet} />
        </div>
      </div>
      {pet.biography && (
        <div>
          <h2 className="mb-1 text-xl font-semibold tracking-tight">Bio</h2>
          <article className="rounded-md border border-neutral-200 p-4">
            <p className="text-zinc-500">{pet.biography}</p>
          </article>
        </div>
      )}
    </div>
  );
};
