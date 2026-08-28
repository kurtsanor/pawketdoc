import { Link } from "react-router-dom";

/**
 * This component represents a card displaying information about a pet.
 * @returns The pet card component.
 */
export const PetCard = () => {
  return (
    <Link className="group flex flex-col border-neutral-200 rounded-md" to="1">
      <div className="relative h-40 bg-accent rounded-md rounded-b-none">
        <img
          src="src/assets/cat.jpg"
          alt="Pet"
          className="
            absolute inset-0
            w-full h-full
            object-cover
            rounded-md rounded-b-none
            transition-transform duration-150 ease-out
            group-hover:translate-x-1 group-hover:-translate-y-1
          "
        />
      </div>

      <article className="py-1">
        <h2 className="text-lg font-semibold">Mikado</h2>
        <p className="text-zinc-500">British Shorthair</p>
        <p className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm">
          Cat
        </p>
      </article>
    </Link>
  );
};
