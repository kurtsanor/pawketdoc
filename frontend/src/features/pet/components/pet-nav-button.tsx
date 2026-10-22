import type { IconProps } from "@tabler/icons-react";
import { NavLink } from "react-router-dom";

interface PetNavButtonProps {
  link: {
    name: string;
    path: string;
    icon: React.ForwardRefExoticComponent<
      IconProps & React.RefAttributes<SVGSVGElement>
    >;
  };
  onNavigate?: () => void;
}

/**
 * A navigation button for the pet section of the application.
 * @param param0 the props for the PetNavButton component, including the link object with name and path.
 * @returns the rendered PetNavButton component.
 */
export const PetNavButton = ({ link, onNavigate }: PetNavButtonProps) => {
  return (
    <li key={link.name}>
      <NavLink
        to={link.path}
        onClick={onNavigate}
        end={link.path === "."}
        className={({ isActive }) =>
          `group mb-1 flex h-10 items-center p-2 transition-colors hover:bg-neutral-100 ${
            isActive ? "border-accent bg-neutral-100" : "border-transparent"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <link.icon
              size={20}
              className={`mr-2 shrink-0 transition-colors ${isActive ? "text-neutral-800" : "text-neutral-500"}`}
              aria-hidden="true"
            />
            <span
              className={`font-medium transition-colors ${isActive ? "text-neutral-800" : "text-neutral-500"}`}
            >
              {link.name}
            </span>
          </>
        )}
      </NavLink>
    </li>
  );
};
