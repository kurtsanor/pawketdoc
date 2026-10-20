import { useAuth } from "@/features/auth/hooks/useAuth";
import { petNavLinks } from "../constants/navigations";
import { PetNavButton } from "./pet-nav-button";
import { IconX } from "@tabler/icons-react";

interface PetSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

/**
 * Sidebar component for the pet section of the application.
 * @returns the rendered PetSidebar component.
 */
export const PetSidebar = ({ isOpen = true, onClose }: PetSidebarProps) => {
  const { data: user } = useAuth();
  const navigationItems = petNavLinks()
    .filter((link) => link.roles.includes(user?.data.role as string))
    .map((link) => (
      <PetNavButton key={link.name} link={link} onNavigate={onClose} />
    ));

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close pet navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/25 md:hidden"
        />
      )}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto bg-white pt-14 shadow-xl transition-transform duration-200 md:sticky md:top-[108px] md:z-auto md:block md:max-h-[calc(100vh-108px)] md:w-48 md:translate-x-0 md:overflow-y-scroll md:bg-transparent md:pt-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 md:hidden">
          <span className="font-semibold">Pet navigation</span>
          <button
            type="button"
            aria-label="Close pet navigation"
            onClick={onClose}
            className="rounded-md p-1 text-neutral-500 hover:bg-neutral-100"
          >
            <IconX size={20} />
          </button>
        </div>
        <nav className="p-0 pt-1">
        <ul className="flex flex-col">{navigationItems}</ul>
        </nav>
      </div>
    </>
  );
};
