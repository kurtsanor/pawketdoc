import { useLocation } from "react-router-dom";
import { navLinks } from "../constants/navigation";
import { NavButton } from "./nav-button";
import { IconChevronsLeft, IconChevronsRight } from "@tabler/icons-react";
import { useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";

/**
 * The MainSidebar component renders the main sidebar navigation for the application.
 * @returns the rendered MainSidebar component.
 */
export const MainSidebar = () => {
  const { data: user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  const navigationItems = navLinks
    .filter((link) => {
      return link.roles.includes(user?.data.role as string);
    })
    .map((link) => {
      const isActive = pathnames.includes(link.normalizedPath);

      return (
        <NavButton
          key={link.path}
          link={link}
          isActive={isActive}
          isCollapsed={isCollapsed}
        />
      );
    });

  return (
    <aside
      className={`hidden max-h-[calc(100vh-56px)] sticky top-[56px] flex-col p-3 transition-all duration-300 md:flex ${isCollapsed ? "w-16" : "w-56"}`}
    >
      <div
        className={`mt-0.5 ${isCollapsed ? "items-center" : "-ml-2"} flex flex-col gap-1`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`text-neutral-500 tracking-tight ${isCollapsed ? "hidden" : "block ml-4"}`}
          >
            Explore
          </span>
          <button
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="p-1 rounded md:hover:bg-neutral-100 transition-colors hover:cursor-pointer"
          >
            {isCollapsed ? (
              <IconChevronsRight size={22} className="text-neutral-500" />
            ) : (
              <IconChevronsLeft size={22} className="text-neutral-500" />
            )}
          </button>
        </div>
      </div>
      <nav className="mt-1 flex-1">
        <ul className="flex flex-col gap-1">{navigationItems}</ul>
      </nav>
    </aside>
  );
};
