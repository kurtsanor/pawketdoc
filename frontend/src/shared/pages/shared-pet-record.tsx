import { useState } from "react";
import {
  IconCalendar,
  IconKey,
  IconPaw,
  IconStethoscope,
} from "@tabler/icons-react";
import { TimelineItem } from "@/features/record/components/timeline-item";
import { DetailsGrid } from "@/features/pet/components/details-grid";
import { PetStats } from "@/features/pet/components/pet-stats";
import type { Pet } from "@/features/pet/types/pet.types";
import type { Record } from "@/features/record/types/record.types";

type Tab = "overview" | "records";

export const SharedPetRecordPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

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

  const records: Record[] = [
    {
      _id: "shared-record-1",
      petId: pet._id,
      type: "Medical Examination",
      title: "Upper respiratory infection",
      notes:
        "Mild upper respiratory infection. Prescribed antibiotics for 7 days.",
      recordDate: new Date("2025-03-10"),
      userId: {
        _id: "shared-vet-1",
        firstName: "Maria",
        lastName: "Santos",
        role: "veterinarian",
        isVerified: true,
      },
    },
    {
      _id: "shared-record-2",
      petId: pet._id,
      type: "Medication",
      title: "Amoxicillin",
      notes: "50mg twice daily for 7 days.",
      recordDate: new Date("2025-03-10"),
      userId: {
        _id: "shared-vet-1",
        firstName: "Maria",
        lastName: "Santos",
        role: "veterinarian",
        isVerified: true,
      },
    },
    {
      _id: "shared-record-3",
      petId: pet._id,
      type: "Observation",
      title: "Sneezing and mild lethargy",
      notes: "Noticed sneezing and mild lethargy. No fever detected at home.",
      recordDate: new Date("2025-03-08"),
      userId: {
        _id: "shared-owner",
        firstName: "Mikado's",
        lastName: "Owner",
        role: "pet-owner",
        isVerified: false,
      },
    },
  ];

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <IconPaw size={15} /> },
    {
      key: "records",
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
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`-mb-px flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 py-2 text-sm font-medium transition-colors sm:flex-initial sm:gap-2 sm:py-2 sm:text-xl tracking-tight ${
                    activeTab === tab.key
                      ? "border-accent text-accent"
                      : "border-transparent text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
            <div className="py-3 sm:py-5">
              {activeTab === "overview" && (
                <div className="flex flex-col gap-4 sm:gap-5">
                  <PetStats pet={pet} />
                  <div>
                    <h2 className="mb-1 text-xl font-semibold tracking-tight">
                      About {pet.name}
                    </h2>
                    <div className="rounded-md border border-zinc-200 bg-white p-4">
                      <DetailsGrid pet={pet} />
                    </div>
                  </div>
                  {pet.biography && (
                    <div>
                      <h2 className="mb-1 text-xl font-semibold tracking-tight">
                        Bio
                      </h2>
                      <article className="rounded-md border border-neutral-200 p-4">
                        <p className="text-zinc-500">{pet.biography}</p>
                      </article>
                    </div>
                  )}
                </div>
              )}
              {activeTab === "records" && (
                <div className="flex flex-col gap-3">
                  {records.length === 0 ? (
                    <div className="rounded-md border border-neutral-200 p-10 text-center text-zinc-400 text-sm">
                      No health records found. Add the first record for Mikado.
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      {records.map((record) => (
                        <TimelineItem key={record._id} record={record} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="rounded-md border border-zinc-200 bg-zinc-100 p-3 text-center sm:p-4">
            <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500 sm:gap-2 sm:text-sm">
              <IconCalendar size={14} className="shrink-0" />
              <span>
                Shared on{" "}
                <span className="font-medium text-zinc-700">
                  {new Date().toLocaleDateString("en-PH", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </span>
            </div>
            <p className="text-[10px] leading-normal text-zinc-400 sm:text-xs">
              This link is temporary and will expire automatically. Powered by{" "}
              <span className="font-semibold text-accent">PawketDoc</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
