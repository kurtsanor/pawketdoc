import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import { Topbar } from "./topbar";
import { MainSidebar } from "../components/main-sidebar";
import { BottomBar } from "../components/bottom-bar";
import { IconChevronDown, IconLogout } from "@tabler/icons-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { userImages } from "@/shared/constants/user-images";
import { BottomBar } from "../components/bottom-bar";

/**
 * The MainLayout component serves as the primary layout for the application, providing a consistent structure with a sidebar and topbar. It uses React Router's Outlet to render nested routes within the main content area.
 * @returns the rendered MainLayout component.
 */
const MainLayout = () => {
  const { data: user, isLoading } = useAuth();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const { mutate: logout } = useLogout();
  const userImage = userImages[Math.floor(Math.random() * userImages.length)];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading) {
    return <div>Loading User...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-off-white max-h-screen overflow-auto">
      <div className="px-1 pr-4 py-2 shadow-sm min-h-14 max-h-14 top-0 sticky bg-white flex items-center justify-between z-50">
        <img src={"/pawlogo.png"} alt="Logo" className={"h-10 w-45"} />
        {/* user profile */}
        <div className="relative" ref={profileDropdownRef}>
          <button
            type="button"
            onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
            className="rounded-md flex p-1 justify-between items-center hover:bg-neutral-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
            aria-expanded={isProfileDropdownOpen}
            aria-label="Open profile menu"
          >
            <div className="flex items-center gap-2">
              <div className="relative h-6.5 w-6.5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                <img
                  src={userImage}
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
            <IconChevronDown className="ml-2 h-4 w-4 text-neutral-400" />
          </button>

          {isProfileDropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-48 rounded-md bg-white border border-neutral-300 shadow-sm p-1 z-20 text-sm">
              <button
                type="button"
                onClick={() => {
                  setIsProfileDropdownOpen(false);
                  logout();
                }}
                className="w-full hover:cursor-pointer text-left p-2 text-zinc-700 hover:bg-zinc-100 flex items-center gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              >
                <IconLogout size={18} className="shrink-0" />
                <span className="font-medium">Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1">
        <MainSidebar />
        {/* Right Side Main Content */}
        <div className="flex min-w-0 flex-col flex-1 shadow-md m-0 ml-0 bg-white">
          <Topbar />
          <main className="flex flex-1 pb-16 md:pb-0">
            <Outlet />
          </main>
        </div>
      </div>
      <BottomBar />
    </div>
  );
};

export default MainLayout;
