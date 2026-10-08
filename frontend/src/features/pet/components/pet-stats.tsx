import { formatDate } from "@/utils/dateFormatter";
import type { Pet } from "../types/pet.types";

interface PetStatsProps {
  pet: Pet;
}

/**
 * Renders a grid of stats for a pet.
 * @param param0 The pet object containing the stats to display.
 * @returns The rendered pet stats component.
 */
export const PetStats = ({ pet }: PetStatsProps) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3">
      <div className="flex flex-col items-center justify-center border-b border-neutral-200 p-4 md:border-b-0 md:border-r">
        <h2 className="max-w-full text-lg font-bold text-accent">
          {pet?.birthdate && formatDate(pet.birthdate)}
        </h2>
        <p className="text-zinc-500">Birthdate</p>
      </div>
      <div className="flex flex-col items-center justify-center border-b border-neutral-200 p-4 md:border-b-0 md:border-r">
        <h2 className="max-w-full text-lg font-bold text-accent">{pet?.species}</h2>
        <p className="text-zinc-500">Species</p>
      </div>
      <div className="flex flex-col items-center justify-center p-4">
        <h2 className="max-w-full text-lg font-bold text-accent truncate">{pet?.breed}</h2>
        <p className="text-zinc-500">Breed</p>
      </div>
    </section>
  );
};
