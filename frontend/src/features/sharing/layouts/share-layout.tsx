import {
  IconCheck,
  IconClipboardList,
  IconCopy,
  IconFileText,
  IconHome,
  IconRefresh,
} from "@tabler/icons-react";
import { NavLink, Outlet, useRouteLoaderData } from "react-router-dom";
import type { ReactNode } from "react";
import { useState } from "react";
import type { ApiResponse } from "@/shared/types/api-response";
import type { SharedPet } from "../types/sharing.types";

type Tab = "overview" | "records" | "documents";

export const ShareLayout = () => {
  const pet = useRouteLoaderData("shared-pet") as ApiResponse<SharedPet>;
  const [isLinkCopied, setIsLinkCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsLinkCopied(true);
      window.setTimeout(() => setIsLinkCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy shared link:", error);
    }
  };

  const tabs: {
    key: Tab;
    label: string;
    path: string;
    icon: ReactNode;
  }[] = [
    {
      key: "overview",
      label: "Overview",
      path: ".",
      icon: <IconHome size={20} />,
    },
    {
      key: "records",
      path: "records",
      label: "Records",
      icon: <IconClipboardList size={20} />,
    },
    {
      key: "documents",
      path: "documents",
      label: "Documents",
      icon: <IconFileText size={20} />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-zinc-900 antialiased">
      <div className="sticky top-0 z-50 flex min-h-14 max-h-14 items-center justify-between bg-white px-3 py-2 shadow-sm sm:px-4">
        <img src={"/pawlogo.png"} alt="Logo" className="h-8 w-auto sm:h-10" />
      </div>

      <div className="flex w-full justify-center">
        <div className="flex w-full max-w-6xl flex-col gap-4 p-4 sm:p-6">
          <div className="flex flex-col gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              {pet.data?.pet.photoUrl ? (
                <img
                  src={pet.data?.pet.photoUrl}
                  alt={pet.data?.pet.name}
                  className="aspect-[4/3] h-auto w-24 shrink-0 rounded-md border border-neutral-200 object-cover sm:h-16 sm:w-25"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-lg font-bold text-zinc-600 sm:h-20 sm:w-20 sm:text-xl">
                  {pet.data?.pet.name[0]}
                </div>
              )}
              <div className="flex flex-col justify-center">
                <h1 className="text-3xl font-bold leading-none tracking-tight">
                  {pet.data?.pet.name}
                </h1>
                <p className="mt-1 text-lg leading-none tracking-tight text-zinc-500">
                  {pet.data?.pet.breed}
                </p>
              </div>
            </div>
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 sm:flex-none sm:px-4 sm:text-base"
                aria-label="Copy shared pet link"
              >
                {isLinkCopied ? (
                  <IconCheck size={20} />
                ) : (
                  <IconCopy size={20} />
                )}
                <span>{isLinkCopied ? "Copied" : "Copy Link"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md border border-neutral-300 bg-off-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 sm:flex-none sm:px-4 sm:text-base"
                aria-label="Refresh shared pet record"
              >
                <IconRefresh size={20} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-md bg-white">
            <div className="no-scrollbar flex gap-2 overflow-x-auto border-neutral-200 pb-1 sm:gap-6">
              {tabs.map((tab) => (
                <NavLink
                  key={tab.key}
                  to={tab.path}
                  end={tab.path === "."}
                  className={({ isActive }) =>
                    `-mb-0 flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 px-2 py-2 text-sm font-medium tracking-tight transition-colors sm:flex-initial sm:gap-2 sm:px-0 sm:py-1.5 sm:text-xl ${
                      isActive
                        ? "border-accent text-accent"
                        : "border-transparent hover:text-accent"
                    }`
                  }
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </NavLink>
              ))}
            </div>
            <div className="min-w-0 py-3 sm:py-5">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
