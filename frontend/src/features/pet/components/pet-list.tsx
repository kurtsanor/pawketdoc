import { usePets } from "../hooks/usePets";
import { PetCard } from "./pet-card";
import { PetListItem } from "./pet-list-item";

/**
 * Container component that renders a grid of pet cards.
 * @returns The pet grid component.
 */
export const PetList = () => {
  const { data, isLoading } = usePets(); // Fetch the list of pets using the custom hook

  if (isLoading) {
    return <div>Loading...</div>; // Show a loading message while the data is being fetched
  }

  const petCards = data?.data?.map((pet) => (
    <PetListItem key={pet._id} pet={pet} /> // Render a PetCard for each pet in the list
  ));

  return <div className="grid grid-cols-1 mt-5">{petCards}</div>;
};
