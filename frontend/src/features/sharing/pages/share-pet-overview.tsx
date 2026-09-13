import { DetailsGrid } from "@/features/pet/components/details-grid";
import { PetStats } from "@/features/pet/components/pet-stats";
import { useRouteLoaderData } from "react-router-dom";
import type { ApiResponse } from "@/shared/types/api-response";
import type { SharedPet } from "../types/sharing.types";

export const SharePetOverviewPage = () => {
  const pet = useRouteLoaderData("shared-pet") as ApiResponse<SharedPet>;

  if (!pet || !pet.data || !pet.data.pet) {
    return <div>Error occurred while fetching pet data.</div>;
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PetStats pet={pet?.data?.pet!} />
      <div>
        <h2 className="mb-1 text-xl font-semibold tracking-tight">
          About {pet?.data?.pet?.name}
        </h2>
        <div className="rounded-md border border-zinc-200 bg-white p-4">
          <DetailsGrid pet={pet?.data?.pet!} />
        </div>
      </div>
      {pet?.data?.pet?.biography && (
        <div>
          <h2 className="mb-1 text-xl font-semibold tracking-tight">Bio</h2>
          <article className="rounded-md border border-neutral-200 p-4">
            <p className="text-zinc-500">{pet?.data?.pet?.biography}</p>
          </article>
        </div>
      )}
    </div>
  );
};
