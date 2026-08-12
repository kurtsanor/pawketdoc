import { Outlet, useLocation } from "react-router-dom";
import { Topbar } from "./topbar";
import { MainSidebar } from "../components/main-sidebar";

/**
 * The MainLayout component serves as the primary layout for the application, providing a consistent structure with a sidebar and topbar. It uses React Router's Outlet to render nested routes within the main content area.
 * @returns the rendered MainLayout component.
 */
const MainLayout = () => {
  const pathnames = useLocation().pathname.split("/").filter(Boolean);
  const inMainSections = pathnames[0] !== "pets" || pathnames.length === 1;

  return (
    <div className="flex min-h-screen bg-off-white max-h-screen overflow-hidden">
      <MainSidebar />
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
