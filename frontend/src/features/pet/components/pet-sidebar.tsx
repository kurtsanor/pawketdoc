import { useAuth } from "@/features/auth/hooks/useAuth";
import { petNavLinks } from "../constants/navigations";
import { PetNavButton } from "./pet-nav-button";

/**
 * Sidebar component for the pet section of the application.
 * @returns the rendered PetSidebar component.
 */
export const PetSidebar = () => {
  const { data: user } = useAuth();
  const navigationItems = petNavLinks()
    .filter((link) => link.roles.includes(user?.data.role as string))
    .map((link) => <PetNavButton key={link.name} link={link} />);

  return (
    <div className="sticky top-[108px] hidden max-h-[calc(100vh-108px)] w-48 shrink-0 overflow-y-scroll border-zinc-200 md:block">
      <nav className="p-0 pt-1">
        <ul className="flex flex-col">{navigationItems}</ul>
      </nav>
    </div>
  );
};
