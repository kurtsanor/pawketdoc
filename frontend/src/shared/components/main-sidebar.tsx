import { useLocation } from "react-router-dom";
import { navLinks } from "../constants/navigation";
import { NavButton } from "./nav-button";
import { IconChevronsLeft, IconChevronsRight } from "@tabler/icons-react";
import { useState } from "react";

/**
 * The MainSidebar component renders the main sidebar navigation for the application.
 * @returns the rendered MainSidebar component.
 */
export const MainSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  const navigationItems = navLinks.map((link) => {
    const isActive = pathnames.includes(link.normalizedPath);

    // if (link.roles.includes(user?.data.role!)) {
    //   return <NavButton link={link} isActive={isActive} />;
    // }
    // return null;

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
      className={`flex max-h-[calc(100vh-56px)] sticky top-[56px] flex-col p-3 transition-all duration-300 ${isCollapsed ? "w-16" : "w-56"}`}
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
