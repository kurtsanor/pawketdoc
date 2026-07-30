import React from "react";
import {
  IconClock,
  IconUser,
  IconAlertCircle,
  IconEdit,
  IconChevronRight,
  IconGenderMale,
} from "@tabler/icons-react";

export const PetOverviewPage = () => {
  // Mock pet data tailored strictly to core properties
  const pet = {
    name: "Milo",
    species: "Dog",
    breed: "Golden Retriever",
    age: "3 years, 2 months",
    gender: "Male (Neutered)",
    owner: "Alex Morgan",
    status: "Active",
    alerts: [
      { id: 1, type: "warning", text: "Rabies booster due in 30 days" },
      { id: 2, type: "info", text: "Flea & Tick medication due next week" },
      { id: 2, type: "info", text: "Flea & Tick medication due next week" },
      { id: 2, type: "info", text: "Flea & Tick medication due next week" },
      { id: 2, type: "info", text: "Flea & Tick medication due next week" },
      { id: 2, type: "info", text: "Flea & Tick medication due next week" },
      { id: 2, type: "info", text: "Flea & Tick medication due next week" },
    ],
  };

  return (
    <div className="w-full max-w-5xl space-y-6 bg-white text-zinc-900 p-4">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-zinc-100 border border-zinc-200/80 flex items-center justify-center text-base font-semibold text-zinc-800 shrink-0">
            {pet.name[0]}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
                {pet.name}
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {pet.status}
              </span>
            </div>
            <p className="text-xs text-zinc-500 font-normal">
              {pet.species} <span className="text-zinc-300">•</span> {pet.breed}
            </p>
          </div>
        </div>

        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white hover:bg-zinc-50 border border-zinc-200 rounded-md shadow-xs transition-all self-start sm:self-auto">
          <IconEdit size={14} />
          Edit Profile
        </button>
      </div>

      {/* Grid Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 bg-zinc-50/60 border border-zinc-200/80 rounded-lg flex items-center gap-3">
          <div className="p-2 rounded-md bg-white border border-zinc-200/80 text-zinc-500 shadow-xs">
            <IconClock size={16} stroke={1.5} />
          </div>
          <div>
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
              Age
            </p>
            <p className="text-xs font-medium text-zinc-800">{pet.age}</p>
          </div>
        </div>

        <div className="p-3.5 bg-zinc-50/60 border border-zinc-200/80 rounded-lg flex items-center gap-3">
          <div className="p-2 rounded-md bg-white border border-zinc-200/80 text-zinc-500 shadow-xs">
            <IconGenderMale size={16} stroke={1.5} />
          </div>
          <div>
            <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
              Gender
            </p>
            <p className="text-xs font-medium text-zinc-800">{pet.gender}</p>
          </div>
        </div>

        <div className="p-3.5 bg-zinc-50/60 border border-zinc-200/80 rounded-lg flex items-center gap-3">
          <div className="p-2 rounded-md bg-white border border-zinc-200/80 text-zinc-500 shadow-xs">
            <IconUser size={16} stroke={1.5} />
          </div>
          <div>
            <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
              Owner
            </p>
            <p className="text-xs font-medium text-zinc-800">{pet.owner}</p>
          </div>
        </div>
      </div>

      {/* Actionable List Section */}
      <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden shadow-xs">
        <div className="p-3.5 px-4 bg-zinc-50/50 border-b border-zinc-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IconAlertCircle size={15} className="text-amber-500" />
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
              Active Notifications ({pet.alerts.length})
            </h2>
          </div>
        </div>

        {pet.alerts.length > 0 ? (
          <div className="divide-y divide-zinc-100">
            {pet.alerts.map((alert) => (
              <div
                key={alert.id}
                className="p-3.5 px-4 text-xs flex items-center justify-between hover:bg-zinc-50 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span className="text-zinc-700 font-medium">
                    {alert.text}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400 group-hover:text-zinc-700 transition-colors text-[11px]">
                  <span>Dismiss</span>
                  <IconChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-xs text-zinc-400">
            No pending alerts or notifications.
          </div>
        )}
      </div>
    </div>
  );
};
