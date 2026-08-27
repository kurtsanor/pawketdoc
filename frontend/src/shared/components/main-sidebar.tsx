import { useLocation } from "react-router-dom";
import { navLinks } from "../constants/navigation";
import { NavButton } from "./nav-button";
import {
  IconUserCircle,
  IconChevronRight,
  IconChevronsLeft,
} from "@tabler/icons-react";
import { useAuth } from "@/features/auth/hooks/useAuth";

/**
 * The MainSidebar component renders the main sidebar navigation for the application.
 * @returns the rendered MainSidebar component.
 */
export const MainSidebar = () => {
  const { data: user, isLoading } = useAuth();
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  if (isLoading) {
    return <div>Loading User...</div>;
  }

  const navigationItems = navLinks.map((link) => {
    const isActive = pathnames.includes(link.normalizedPath);

    // if (link.roles.includes(user?.data.role!)) {
    //   return <NavButton link={link} isActive={isActive} />;
    // }
    // return null;

    return <NavButton link={link} isActive={isActive} />;
  });

  return (
    <aside className="flex w-56 flex-col p-3">
      <div className="mt-2 -ml-2 flex flex-col">
        <div className="justify-end flex">
          <button className="p-0.5 rounded md:hover:bg-neutral-200">
            <IconChevronsLeft
              size={20}
              className="text-neutral-400 hover:text-neutral-600"
            />
          </button>
        </div>
        <img src="/pawlogo.png" alt="Logo" className="h-10 w-45" />
      </div>
      <nav className="mt-5 flex-1">
        <ul className="flex flex-col">{navigationItems}</ul>
      </nav>

      {/* User Profile Section */}
      <div className="mt-4 rounded-md mb-1 flex justify-between items-center hover:bg-neutral-100 p-2 cursor-pointer">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
            <IconUserCircle size={30} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-neutral-900">
              {user?.data.firstName} {user?.data.lastName}
            </p>
            <p className="truncate text-sm text-neutral-500 lowercase first-letter:uppercase">
              {user?.data.role}
            </p>
          </div>
        </div>
        <IconChevronRight className="ml-2 h-4 w-4 text-neutral-400" />
      </div>
    </aside>
  );
};
