import {
  IconPaw,
  IconVaccine,
  IconAlertCircle,
  IconCircleCheck,
  IconFilter,
  IconSearch,
  IconMapPin,
  IconChevronDown,
} from "@tabler/icons-react";
import { useState } from "react";

type VaccinationType = "all" | "anti-rabies" | "5-in-1" | "deworming";

export const LGUDashboardPage = () => {
  const [selectedVaccine, setSelectedVaccine] =
    useState<VaccinationType>("all");

  const stats = {
    totalPets: 142,
    vaccinated: 98,
    unvaccinated: 44,
    coverageRate: 69,
  };

  const vaccineBreakdown = [
    {
      name: "Anti-Rabies",
      vaccinated: 98,
      total: 115,
      rate: 85,
      type: "dog",
    },
    {
      name: "5-in-1 Vaccine",
      vaccinated: 76,
      total: 115,
      rate: 66,
      type: "dog",
    },
    {
      name: "Cat Vaccines",
      vaccinated: 18,
      total: 27,
      rate: 67,
      type: "cat",
    },
    {
      name: "Deworming",
      vaccinated: 60,
      total: 142,
      rate: 42,
      type: "both",
    },
  ];

  const recentActivity = [
    {
      petName: "Dog",
      vaccine: "Anti-Rabies",
      date: "May 1, 2025",
      status: "vaccinated",
    },
    {
      petName: "Cat",
      vaccine: "Cat Vaccine",
      date: "Apr 28, 2025",
      status: "vaccinated",
    },
    {
      petName: "Dog",
      vaccine: "5-in-1",
      date: "Apr 25, 2025",
      status: "overdue",
    },
    {
      petName: "Dog",
      vaccine: "Anti-Rabies",
      date: "Apr 20, 2025",
      status: "vaccinated",
    },
    {
      petName: "Cat",
      vaccine: "Deworming",
      date: "Apr 18, 2025",
      status: "overdue",
    },
  ];

  return (
    <div className="flex w-full justify-center">
      <div className="flex flex-col w-full max-w-5xl p-4 gap-5">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">LGU Dashboard</h1>
            <div className="flex items-center gap-1.5 text-zinc-500 mt-1">
              <IconMapPin size={16} />
              <span>Makati City, Metro Manila</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-md px-3 py-2 text-sm text-zinc-500">
            <span>Read-only view</span>
          </div>
        </div>
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-zinc-500 text-sm">
              <IconPaw size={16} />
              <span>Total registered pets</span>
            </div>
            <p className="text-3xl font-bold text-zinc-800">
              {stats.totalPets}
            </p>
          </div>
          <div className="border border-emerald-200 bg-emerald-50 rounded-md p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-emerald-600 text-sm">
              <IconCircleCheck size={16} />
              <span>Vaccinated</span>
            </div>
            <p className="text-3xl font-bold text-emerald-700">
              {stats.vaccinated}
            </p>
          </div>
          <div className="border border-red-200 bg-red-50 rounded-md p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <IconAlertCircle size={16} />
              <span>Unvaccinated</span>
            </div>
            <p className="text-3xl font-bold text-red-700">
              {stats.unvaccinated}
            </p>
          </div>
          <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-zinc-500 text-sm">
              <IconVaccine size={16} />
              <span>Coverage rate</span>
            </div>
            <p className="text-3xl font-bold text-accent">
              {stats.coverageRate}%
            </p>
          </div>
        </div>
        {/* Coverage Bar */}
        <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Overall vaccination coverage</h2>
            <span className="text-sm text-zinc-500">
              {stats.vaccinated} of {stats.totalPets} pets vaccinated
            </span>
          </div>
          <div className="w-full bg-zinc-100 rounded-full h-3 overflow-hidden">
            <div
              className="h-3 rounded-full bg-accent transition-all"
              style={{ width: `${stats.coverageRate}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>0%</span>
            <span className="text-accent font-medium">
              {stats.coverageRate}% coverage
            </span>
            <span>100%</span>
          </div>
        </div>
        {/* Two column layout */}
        <div className="grid grid-cols-2 gap-4">
          {/* Vaccine Breakdown */}
          <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-4">
            <h2 className="font-semibold">Breakdown by vaccine type</h2>
            <div className="flex flex-col gap-3">
              {vaccineBreakdown.map((vaccine) => (
                <div key={vaccine.name} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-zinc-700">
                      {vaccine.name}
                    </span>
                    <span className="text-zinc-500">
                      {vaccine.vaccinated}/{vaccine.total} —{" "}
                      <span
                        className={`font-medium ${
                          vaccine.rate >= 80
                            ? "text-emerald-600"
                            : vaccine.rate >= 60
                              ? "text-yellow-600"
                              : "text-red-600"
                        }`}
                      >
                        {vaccine.rate}%
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-zinc-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        vaccine.rate >= 80
                          ? "bg-emerald-500"
                          : vaccine.rate >= 60
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                      style={{ width: `${vaccine.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Species Breakdown */}
          <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-4">
            <h2 className="font-semibold">Breakdown by species</h2>
            <div className="flex flex-col gap-3">
              {/* Dogs */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-md p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🐶</span>
                    <span className="font-medium text-zinc-700">Dogs</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-500">
                    115 total
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-md p-2 text-center">
                    <p className="font-bold text-emerald-700">98</p>
                    <p className="text-xs text-emerald-600">Vaccinated</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-md p-2 text-center">
                    <p className="font-bold text-red-700">17</p>
                    <p className="text-xs text-red-600">Unvaccinated</p>
                  </div>
                </div>
              </div>
              {/* Cats */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-md p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🐱</span>
                    <span className="font-medium text-zinc-700">Cats</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-500">
                    27 total
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-md p-2 text-center">
                    <p className="font-bold text-emerald-700">18</p>
                    <p className="text-xs text-emerald-600">Vaccinated</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-md p-2 text-center">
                    <p className="font-bold text-red-700">9</p>
                    <p className="text-xs text-red-600">Unvaccinated</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Recent Vaccination Activity */}
        <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent vaccination activity</h2>
            <span className="text-xs text-zinc-400">
              Anonymized — no owner information shown
            </span>
          </div>
          <div className="flex flex-col divide-y divide-neutral-100">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      activity.status === "vaccinated"
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium text-zinc-700">
                      {activity.petName} — {activity.vaccine}
                    </p>
                    <p className="text-xs text-zinc-400">{activity.date}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                    activity.status === "vaccinated"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}
                >
                  {activity.status === "vaccinated" ? "Vaccinated" : "Overdue"}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-400 text-center pt-2 border-t border-neutral-100">
            Individual owner names and contact details are not shown in
            compliance with RA 10173.
          </p>
        </div>
      </div>
    </div>
  );
};
