import { useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { navLinks } from "../constants/navigation";
import { NavButton } from "./nav-button";

export const BottomBar = () => {
  const { data: user } = useAuth();
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  const navigationItems = navLinks
    .filter((link) => link.roles.includes(user?.data.role as string))
    .map((link) => (
      <NavButton
        key={link.path}
        link={link}
        isActive={pathnames.includes(link.normalizedPath)}
        isCollapsed
        isIconOnly
      />
    ));

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white px-3 py-2 shadow-[0_-2px_8px_rgba(0,0,0,0.06)] md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-center justify-around gap-1">
        {navigationItems}
      </ul>
    </nav>
  );
};
