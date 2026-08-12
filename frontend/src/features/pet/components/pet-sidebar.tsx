import { petNavLinks } from "../constants/navigations";
import { PetNavButton } from "./pet-nav-button";

/**
 * Sidebar component for the pet section of the application.
 * @returns the rendered PetSidebar component.
 */
export const PetSidebar = () => {
  const navigationItems = petNavLinks("1").map((link) => (
    <PetNavButton key={link.name} link={link} />
  ));

  return (
    <nav className="p-3">
      <ul className="flex flex-col">{navigationItems}</ul>
    </nav>
  );
};
