import { useLocation } from "react-router-dom";
import { navLinks } from "../constants/navigation";
import { NavButton } from "./nav-button";
import {
  IconUserCircle,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState } from "react";

/**
 * The MainSidebar component renders the main sidebar navigation for the application.
 * @returns the rendered MainSidebar component.
 */
export const MainSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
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
      className={`flex flex-col p-3 transition-all duration-300 ${isCollapsed ? "w-16" : "w-56"}`}
    >
      <div className={`mt-2 ${isCollapsed ? "" : "-ml-2"} flex flex-col gap-1`}>
        <div
          className={`${isCollapsed ? "justify-center" : "justify-end"} flex`}
        >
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
        <img
          src={isCollapsed ? "/purelogo.png" : "/pawlogo.png"}
          alt="Logo"
          className={isCollapsed ? "h-10 w-10" : "h-10 w-45"}
        />
      </div>
      <nav className="mt-5 flex-1">
        <ul className="flex flex-col gap-1">{navigationItems}</ul>
      </nav>

      {/* User Profile Section */}
      <div className="mt-4 rounded-md mb-1 flex justify-between items-center hover:bg-neutral-100 cursor-pointer">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
            <IconUserCircle size={30} />
          </div>
          <div className={`min-w-0 flex-1 ${isCollapsed ? "hidden" : "block"}`}>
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
