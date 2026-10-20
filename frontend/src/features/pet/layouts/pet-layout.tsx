import { Outlet } from "react-router-dom";
import { PetSidebar } from "../components/pet-sidebar";

/**
 * The PetLayout component serves as the layout for the pet section of the application, providing a sidebar and a main content area. It uses React Router's Outlet to render nested routes within the main content area.
 * @returns the rendered PetLayout component.
 */
const PetLayout = () => {
  return (
    <div className="flex min-w-0 flex-1">
      <PetSidebar />
      <div className="min-w-0 flex-1 justify-center overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default PetLayout;
