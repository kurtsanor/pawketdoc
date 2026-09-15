import type { SharedPetDto } from "../types/sharing.types";
import { SharedPetCardList } from "./shard-pet-card-list";
import { SharedPetCardGrid } from "./shared-pet-card-grid";

interface ToggleableDisplayProps {
  layoutMode: "grid" | "list";
  filteredPets: SharedPetDto[];
}

/**
 * A component that toggles between displaying shared pets in a grid or list layout based on the provided layout mode.
 * @param param0 The props for the component.
 * @returns The rendered ToggleableDisplay component.
 */
export const ToggleableDisplay = ({
  layoutMode,
  filteredPets,
}: ToggleableDisplayProps) => {
  return (
    <div
      className={`mt-5 ${
        layoutMode === "grid" ? "grid grid-cols-3 gap-4" : "flex flex-col gap-0"
      }`}
    >
      {filteredPets.map((pet) =>
        layoutMode === "grid" ? (
          <SharedPetCardGrid key={pet.petId._id} pet={pet} />
        ) : (
          <SharedPetCardList key={pet.petId._id} pet={pet} />
        ),
      )}
    </div>
  );
};
