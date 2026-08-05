import { NavLink, Outlet } from "react-router-dom";
import { petNavLinks } from "../constants/navigations";

const PetLayout = () => {
  const navigationItems = petNavLinks("1").map((link) => (
    <li key={link.name}>
      <NavLink
        to={link.path}
        end={link.path === "."}
        className={({ isActive }) =>
          `group mb-1 flex items-center rounded-md p-2 transition-colors hover:bg-neutral-100 ${
            isActive ? "bg-neutral-100" : ""
          }`
        }
      >
        {({ isActive }) => (
          <span
            className={`font-medium transition-colors ${
              isActive ? "text-accent" : "text-neutral-500"
            }`}
          >
            {link.name}
          </span>
        )}
      </NavLink>
    </li>
  ));

  return (
    <div className="flex flex-1 border-t border-gray-200">
      <div className="w-48 shrink-0 border-r border-zinc-200">
        <nav className="p-3">
          <ul className="flex flex-col">{navigationItems}</ul>
        </nav>
      </div>
      <div className="mb-8 flex flex-1 justify-center overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default PetLayout;
