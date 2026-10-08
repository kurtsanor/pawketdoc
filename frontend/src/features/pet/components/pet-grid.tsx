import type { Pet } from "../types/pet.types";
import { PetCard } from "./pet-card";

type PetGridProps = {
  queryPending: boolean;
  queryResults: Pet[];
};

/**
 * Container component that renders a grid of pet cards.
 * @returns The pet grid component.
 */
export const PetGrid = ({ queryPending, queryResults }: PetGridProps) => {
  if (queryPending) {
    return <div>Loading...</div>; // Show a loading message while the data is being fetched
  }

  const petCards = queryResults?.map((pet) => (
    <PetCard key={pet._id} pet={pet} /> // Render a PetCard for each pet in the list
  ));

  return <div className="grid grid-cols-[repeat(auto-fit,minmax(265px,1fr))] gap-4 mt-5">{petCards}</div>;
};
