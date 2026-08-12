import { useLocation } from "react-router-dom";
import { navLinks } from "../constants/navigation";
import { NavButton } from "./nav-button";
import { IconUserCircle, IconLogout2 } from "@tabler/icons-react";

const currentUser = {
  name: "John Doe",
  role: "Pet Owner",
};

/**
 * The MainSidebar component renders the main sidebar navigation for the application.
 * @returns the rendered MainSidebar component.
 */
export const MainSidebar = () => {
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  const navigationItems = navLinks.map((link) => {
    const isActive = pathnames.includes(link.normalizedPath);
    return <NavButton link={link} isActive={isActive} />;
  });

  return (
    <aside className="flex w-56 flex-col p-3">
      <div className="mt-2 -ml-2">
        <img src="/pawlogo.png" alt="Logo" className="h-10 w-45" />
      </div>
      <nav className="mt-5 flex-1">
        <ul className="flex flex-col">{navigationItems}</ul>
      </nav>
      <div className="mt-4 rounded-md mb-1">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
            <IconUserCircle size={30} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-neutral-900">
              {currentUser.name}
            </p>
            <p className="truncate text-sm text-neutral-500">
              {currentUser.role}
            </p>
          </div>
        </div>
        <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-neutral-200 px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-900">
          <IconLogout2 size={16} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
