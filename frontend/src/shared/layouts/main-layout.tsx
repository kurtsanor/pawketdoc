import { Outlet } from "react-router-dom";
import { Topbar } from "./topbar";
import { MainSidebar } from "../components/main-sidebar";
import { IconChevronRight } from "@tabler/icons-react";
import { useAuth } from "@/features/auth/hooks/useAuth";

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

/**
 * The MainLayout component serves as the primary layout for the application, providing a consistent structure with a sidebar and topbar. It uses React Router's Outlet to render nested routes within the main content area.
 * @returns the rendered MainLayout component.
 */
const MainLayout = () => {
  const { data: user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading User...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-off-white max-h-screen overflow-auto">
      <div className="px-1 pr-4 py-2 shadow-sm min-h-14 max-h-14 top-0 sticky bg-white flex items-center justify-between z-50">
        <img src={"/pawlogo.png"} alt="Logo" className={"h-10 w-45"} />
        {/* user profile */}
        <div className=" rounded-md flex p-1 justify-between items-center hover:bg-neutral-100 cursor-pointer">
          <div className="flex items-center gap-2">
            <div className="relative h-6.5 w-6.5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
              <img
                src={`https://ui-avatars.com/api/?name=${user?.data.firstName}+${user?.data.lastName}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
                alt={`${user?.data.firstName} ${user?.data.lastName}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1 flex items-center">
              <p className="truncate font-semibold tracking-tight">
                {user?.data.firstName} {user?.data.lastName}
              </p>
            </div>
          </div>
          <IconChevronRight className="ml-2 h-4 w-4 text-neutral-400" />
        </div>
      </div>
      <div className="flex flex-1">
        <MainSidebar />
        {/* Right Side Main Content */}
        <div className="flex flex-col flex-1 shadow-md m-0 ml-0 bg-white">
          <Topbar />
          <main className={`flex flex-1`}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
