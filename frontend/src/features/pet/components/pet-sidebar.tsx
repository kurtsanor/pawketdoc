import { petNavLinks } from "../constants/navigations";
import { PetNavButton } from "./pet-nav-button";

/**
 * Sidebar component for the pet section of the application.
 * @returns the rendered PetSidebar component.
 */
export const PetSidebar = () => {
  const navigationItems = petNavLinks().map((link) => (
    <PetNavButton key={link.name} link={link} />
  ));

  return (
    <div className="w-48 shrink-0 border-r border-zinc-200 sticky top-[108px] max-h-[calc(100vh-108px)] overflow-y-auto">
      <nav className="p-3">
        <ul className="flex flex-col">{navigationItems}</ul>
      </nav>
    </div>
  );
};
