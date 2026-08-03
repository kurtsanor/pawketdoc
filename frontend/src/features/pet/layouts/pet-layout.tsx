import { Link, Outlet, useLocation } from "react-router-dom";
import { petNavLinks } from "../constants/navigations";

const PetLayout = () => {
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  const navigationItems = petNavLinks("1").map((link) => {
    const isActive = pathnames.includes(link.normalizedPath);
    return (
      <li key={link.name}>
        <Link
          to={link.path}
          className={`group mb-1 flex items-center rounded-md p-2 transition-colors hover:bg-neutral-100 ${isActive ? "bg-neutral-100" : ""}`}
        >
          <span
            className={`font-medium ${isActive ? "text-accent" : "text-neutral-500"} transition-colors`}
          >
            {link.name}
          </span>
        </Link>
      </li>
    );
  });

  return (
    <div className="flex flex-1 border-t border-gray-200">
      {/* Inner Sidebar */}
      <div className="w-48 shrink-0 border-r border-zinc-200">
        <nav className="p-3">
          <ul className="flex flex-col">{navigationItems}</ul>
        </nav>
      </div>
      {/* Main Content */}
      <div className="flex flex-1 overflow-auto justify-center mb-8">
        <Outlet />
      </div>
    </div>
  );
};

export default PetLayout;
