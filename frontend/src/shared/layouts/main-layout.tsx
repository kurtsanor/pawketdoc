import { Link, Outlet, useLocation } from "react-router-dom";
import { IconLogout2, IconUserCircle } from "@tabler/icons-react";
import { navLinks } from "../constants/navigation";
import { Topbar } from "./topbar";

const currentUser = {
  name: "John Doe",
  role: "Pet Owner",
};

const MainLayout = () => {
  const pathnames = useLocation().pathname.split("/").filter(Boolean);
  const inMainSections = pathnames[0] !== "pets" || pathnames.length === 1;

  const navigationItems = navLinks.map((link) => {
    const isActive = pathnames.includes(link.normalizedPath);
    return (
      <li key={link.name}>
        <Link
          to={link.path}
          className={`group mb-1 flex items-center rounded-md p-2 transition-colors hover:bg-neutral-100 ${isActive ? "bg-neutral-100" : ""}`}
        >
          <link.icon
            size={20}
            className={`mr-2 transition-colors text-accent fill-accent ${isActive ? "text-accent fill-accent" : "text-neutral-500 fill-none"}`}
          />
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
    <div className="flex min-h-screen bg-off-white max-h-screen overflow-hidden">
      {/* // Sidebar */}
      <aside className="flex w-56 flex-col p-3">
        <div className="absolute -top-7 -ml-2">
          <img src="/doc.webp" alt="Logo" className="h-35 w-40" />
        </div>
        <nav className="mt-20 flex-1 z-999">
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
      {/* Right Side Main Content */}
      <div className="flex flex-col flex-1 rounded-md shadow-md m-4 ml-0 bg-white">
        <Topbar />
        <main
          className={`flex flex-1 overflow-auto ${inMainSections ? "mb-5" : "mb-0"}`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
