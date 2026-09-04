import type { Pet } from "../types/pet.types";
import { PetListItem } from "./pet-list-item";


type PetListProps = {
  queryPending : boolean,
  queryResults : Pet[]
}


/**
 * Container component that renders a list of pet cards.
 * @returns The pet list component.
 */
export const PetList = ({
  queryPending,
  queryResults
} : PetListProps ) => {
  if (queryPending) {
    return <div>Loading...</div>; // Show a loading message while the data is being fetched
  }

  const petCards = queryResults.map((pet) => (
    <PetListItem key={pet._id} pet={pet} /> // Render a PetCard for each pet in the list
  ));

  return <div className="grid grid-cols-1 mt-5">{petCards}</div>;
};
