import { Link } from "react-router-dom";

/**
 * This component represents a card displaying information about a pet.
 * @returns The pet card component.
 */
export const PetCard = () => {
  return (
    <Link
      className="flex flex-col border border-neutral-200 rounded-md hover:shadow-sm"
      to="1"
    >
      <img
        src="src/assets/cat.jpg"
        alt="Pet"
        className="w-full h-40 object-cover rounded-md rounded-b-none"
      />
      <article className="p-2">
        <h2 className="text-lg font-semibold">Mikado</h2>
        <p className="text-sm text-zinc-500">British Shorthair</p>
      </article>
    </Link>
  );
};
