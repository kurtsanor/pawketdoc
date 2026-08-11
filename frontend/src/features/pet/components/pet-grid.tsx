import { PetCard } from "./pet-card";

/**
 * Container component that renders a grid of pet cards.
 * @returns The pet grid component.
 */
export const PetGrid = () => {
  return (
    <div className="grid grid-cols-3 gap-4 mt-5">
      <PetCard />
      <PetCard />
      <PetCard />
      <PetCard />
      <PetCard />
      <PetCard />
    </div>
  );
};
