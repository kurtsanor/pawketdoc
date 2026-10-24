import {
  IconCalendar,
  IconPaw,
  IconCat,
  IconMars,
  IconVenus,
  IconCheck,
  IconScale,
} from "@tabler/icons-react";
import type { Pet } from "../types/pet.types";
import { formatDate } from "@/utils/dateFormatter";

interface DetailsGridProps {
  pet: Pet;
}

/**
 * Renders a grid of details for a pet.
 * @param param0 The pet object containing the details to display.
 * @returns The rendered details grid component.
 */
export const DetailsGrid = ({ pet }: DetailsGridProps) => {
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] min-[1300px]:grid-cols-3 gap-3">
      <div className="flex items-center gap-3">
        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
          <IconCalendar size={24} />
        </div>

        <div className="flex flex-col">
          <dt className="text-base font-medium text-zinc-900">Birthdate</dt>
          <dd className="text-sm text-zinc-500">
            {pet?.birthdate && formatDate(pet.birthdate)}
          </dd>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
          <IconScale size={24} />
        </div>

        <div className="flex flex-col">
          <dt className="text-base font-medium text-zinc-900">Weight</dt>
          <dd className="text-sm text-zinc-500">
            {pet.weight != null ? `${pet.weight} kg` : "Not provided"}
          </dd>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
          <IconPaw size={24} />
        </div>

        <div className="flex flex-col">
          <dt className="text-base font-medium text-zinc-900">Species</dt>
          <dd className="text-sm text-zinc-500">{pet?.species}</dd>
        </div>
      </div>

      <div className="flex flex-1 items-center gap-3">
        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
          <IconCat size={24} />
        </div>

        <div className="flex min-w-0 flex-col">
          <dt className="text-base font-medium text-zinc-900">Breed</dt>
          <dd className="text-sm text-zinc-500 truncate">{pet?.breed}</dd>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
          {pet.gender === "Male" ? (
            <IconMars size={24} />
          ) : (
            <IconVenus size={24} />
          )}
        </div>

        <div className="flex flex-col">
          <dt className="text-base font-medium text-zinc-900">Sex</dt>
          <dd className="text-sm text-zinc-500">{pet?.gender}</dd>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
          <IconCheck size={24} />
        </div>

        <div className="flex flex-col">
          <dt className="text-base font-medium text-zinc-900">
            Neutered / Spayed
          </dt>
          <dd className="text-sm text-zinc-500">
            {pet?.isNeutered ? "Yes" : "No"}
          </dd>
        </div>
      </div>
    </dl>
  );
};
