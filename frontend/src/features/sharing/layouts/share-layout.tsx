import { IconKey } from "@tabler/icons-react";
import { NavLink, Outlet, useRouteLoaderData } from "react-router-dom";
import type { ApiResponse } from "@/shared/types/api-response";
import type { SharedPet } from "../types/sharing.types";

type Tab = "overview" | "records" | "documents";

export const ShareLayout = () => {
  const pet = useRouteLoaderData("shared-pet") as ApiResponse<SharedPet>;

  const tabs: {
    key: Tab;
    label: string;
    path: string;
  }[] = [
    {
      key: "overview",
      label: "Overview",
      path: ".",
    },
    {
      key: "records",
      path: "records",
      label: "Records",
    },
    {
      key: "documents",
      path: "documents",
      label: "Documents",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-zinc-900 antialiased">
      <div className="sticky top-0 z-50 flex min-h-14 max-h-14 items-center justify-between bg-white px-3 py-2 shadow-sm sm:px-4">
        <img src={"/pawlogo.png"} alt="Logo" className="h-8 w-auto sm:h-10" />
        {/* user profile */}
        {/* <div className=" rounded-md flex p-1 justify-between items-center hover:bg-neutral-100 cursor-pointer">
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
        </div> */}
      </div>

      <div className="flex w-full justify-center">
        <div className="flex w-full max-w-6xl flex-col gap-4 p-4 sm:p-6">
          <div className="flex flex-col gap-8 rounded-md">
            <div className="flex flex-col gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                {pet.data?.pet.photoUrl ? (
                  <img
                    src={pet.data?.pet.photoUrl}
                    alt={pet.data?.pet.name}
                    className="h-16 w-25 shrink-0 rounded-md border border-neutral-200 object-cover sm:h-16 sm:w-25"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-lg font-bold text-zinc-600 sm:h-20 sm:w-20 sm:text-xl">
                    {pet.data?.pet.name[0]}
                  </div>
                )}
                <div className="flex flex-col justify-center">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl leading-none">
                    {pet.data?.pet.name}
                  </h1>
                  <p className="text-xs text-zinc-500 sm:mt-1 sm:text-lg leading-none tracking-tight">
                    {pet.data?.pet.breed}
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <button
                  onClick={() => {}}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-white transition-all hover:opacity-90 active:scale-95 sm:w-auto sm:text-base"
                >
                  <IconKey size={18} />
                  <span>Request Access</span>
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-md bg-white">
            <div className="no-scrollbar flex gap-2 overflow-x-auto border-neutral-200 sm:gap-6">
              {tabs.map((tab) => (
                <NavLink
                  key={tab.key}
                  to={tab.path}
                  end={tab.path === "."}
                  className={({ isActive }) =>
                    `-mb-px flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 px-2 py-2 text-sm font-medium tracking-tight transition-colors sm:flex-initial sm:gap-2 sm:px-0 sm:py-1.5 sm:text-xl ${
                      isActive
                        ? "border-accent text-accent"
                        : "border-transparent hover:text-accent"
                    }`
                  }
                >
                  <span>{tab.label}</span>
                </NavLink>
              ))}
            </div>
            <div className="py-3 sm:py-5">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
