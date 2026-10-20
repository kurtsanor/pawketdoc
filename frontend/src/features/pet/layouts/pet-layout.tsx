import { Outlet } from "react-router-dom";
import { PetSidebar } from "../components/pet-sidebar";
import { IconMenu2 } from "@tabler/icons-react";
import { useState } from "react";

/**
 * The PetLayout component serves as the layout for the pet section of the application, providing a sidebar and a main content area. It uses React Router's Outlet to render nested routes within the main content area.
 * @returns the rendered PetLayout component.
 */
const PetLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-w-0 flex-1">
      <button
        type="button"
        aria-label="Open pet navigation"
        onClick={() => setIsSidebarOpen(true)}
        className="fixed bottom-20 left-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full hover:cursor-pointer border border-neutral-200 bg-off-white text-zinc-700 shadow-lg md:hidden"
      >
        <IconMenu2 size={22} />
      </button>
      <PetSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex min-w-0 flex-1 justify-center overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default PetLayout;
