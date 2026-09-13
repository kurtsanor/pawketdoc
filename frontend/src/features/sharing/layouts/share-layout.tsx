import {
  IconCalendar,
  IconKey,
  IconPaw,
  IconStethoscope,
} from "@tabler/icons-react";
import type { Pet } from "@/features/pet/types/pet.types";
import { NavLink, Outlet } from "react-router-dom";

type Tab = "overview" | "records";

export const ShareLayout = () => {
  const pet: Pet = {
    _id: "shared-mikado",
    name: "Mikado",
    species: "Cat",
    breed: "British Shorthair",
    birthdate: new Date("2022-05-10"),
    gender: "Male",
    photoUrl: "/src/assets/cat.jpg",
    biography:
      "Mikado is a friendly and curious cat who loves to play and explore.",
    isNeutered: true,
    userId: "shared-owner",
    createdAt: "2025-03-08T00:00:00.000Z",
    updatedAt: "2025-03-10T00:00:00.000Z",
  };

  const tabs: {
    key: Tab;
    label: string;
    icon: React.ReactNode;
    path: string;
  }[] = [
    {
      key: "overview",
      label: "Overview",
      path: ".",
      icon: <IconPaw size={15} />,
    },
    {
      key: "records",
      path: "records",
      label: "Records",
      icon: <IconStethoscope size={15} />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-zinc-900 antialiased">
      <div className="px-1 pr-4 py-2 shadow-sm min-h-14 max-h-14 top-0 sticky bg-white flex items-center justify-between z-50">
        <img src={"/pawlogo.png"} alt="Logo" className={"h-10 w-45"} />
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
        <div className="flex w-full max-w-5xl flex-col gap-4 p-6">
          <div className="flex flex-col gap-8 rounded-md">
            <div className="flex flex-col gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                {pet.photoUrl ? (
                  <img
                    src={pet.photoUrl}
                    alt={pet.name}
                    className="h-16 w-25 shrink-0 rounded-md border border-neutral-200 object-cover sm:h-16 sm:w-25"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-lg font-bold text-zinc-600 sm:h-20 sm:w-20 sm:text-xl">
                    {pet.name[0]}
                  </div>
                )}
                <div className="flex flex-col justify-center">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {pet.name}
                  </h1>
                  <p className="mt-0.5 text-xs text-zinc-500 sm:mt-0 sm:text-lg">
                    {pet.breed}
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
            <div className="no-scrollbar flex border-b border-neutral-200 gap-6 ">
              {tabs.map((tab) => (
                <NavLink
                  key={tab.key}
                  to={tab.path}
                  end={tab.path === "."}
                  className={({ isActive }) =>
                    `-mb-px flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 py-2 text-sm font-medium transition-colors sm:flex-initial sm:gap-2 sm:py-2 sm:text-xl tracking-tight ${
                      isActive
                        ? "border-accent text-accent"
                        : "border-transparent text-zinc-500 hover:text-zinc-800"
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
          <div className="flex flex-col gap-4 border-t border-zinc-200 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-saturated-accent text-accent">
                <IconCalendar size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold text-zinc-800">
                  Shared veterinary record
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Available through this temporary link · Shared on{" "}
                  <span className="font-medium text-zinc-700">
                    {new Date().toLocaleDateString("en-PH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </p>
              </div>
            </div>

            <div className="border-l-2 border-accent pl-3 sm:text-right">
              <p className="text-sm font-bold tracking-tight text-accent">
                PawketDoc
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                Connected care, made simpler.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
