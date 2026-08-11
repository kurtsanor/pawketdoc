import {
  IconCalendar,
  IconPaw,
  IconCat,
  IconMars,
  IconVenus,
  IconCheck,
} from "@tabler/icons-react";

interface DetailsGridProps {
  pet: {
    birthdate: string;
    species: string;
    breed: string;
    gender: "Male" | "Female";
    isNeutered: boolean;
  };
}

/**
 * Renders a grid of details for a pet.
 * @param param0 The pet object containing the details to display.
 * @returns The rendered details grid component.
 */
export const DetailsGrid = ({ pet }: DetailsGridProps) => {
  return (
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="flex items-start gap-3">
        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
          <IconCalendar size={24} />
        </div>
        <div className="flex flex-col">
          <dt className="text-sm text-zinc-400">Birthdate</dt>
          <dd className="text-zinc-900 font-medium">{pet.birthdate}</dd>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
          <IconPaw size={24} />
        </div>
        <div className="flex flex-col">
          <dt className="text-sm text-zinc-400">Species</dt>
          <dd className="text-zinc-900 font-medium">{pet.species}</dd>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
          <IconCat size={24} />
        </div>
        <div className="flex flex-col">
          <dt className="text-sm text-zinc-400">Breed</dt>
          <dd className="text-zinc-900 font-medium">{pet.breed}</dd>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
          {pet.gender === "Male" ? (
            <IconMars size={24} />
          ) : (
            <IconVenus size={24} />
          )}
        </div>
        <div className="flex flex-col">
          <dt className="text-sm text-zinc-400">Sex</dt>
          <dd className="font-medium text-zinc-900">{pet.gender}</dd>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
          <IconCheck size={24} />
        </div>
        <div className="flex flex-col">
          <dt className="text-sm text-zinc-400">Neutered / Spayed</dt>
          <dd className="font-medium text-zinc-900">
            {pet.isNeutered ? "Yes" : "No"}
          </dd>
        </div>
      </div>
    </dl>
  );
};
