import { NavLink } from "react-router-dom";

interface PetNavButtonProps {
  link: {
    name: string;
    path: string;
  };
}

/**
 * A navigation button for the pet section of the application.
 * @param param0 the props for the PetNavButton component, including the link object with name and path.
 * @returns the rendered PetNavButton component.
 */
export const PetNavButton = ({ link }: PetNavButtonProps) => {
  return (
    <li key={link.name}>
      <NavLink
        to={link.path}
        end={link.path === "."}
        className={({ isActive }) =>
          `group mb-1 flex items-center rounded-md p-2 transition-colors hover:bg-neutral-100 ${
            isActive ? "bg-neutral-100" : ""
          }`
        }
      >
        {({ isActive }) => (
          <span
            className={`font-medium transition-colors ${
              isActive ? "text-accent" : "text-neutral-500"
            }`}
          >
            {link.name}
          </span>
        )}
      </NavLink>
    </li>
  );
};
