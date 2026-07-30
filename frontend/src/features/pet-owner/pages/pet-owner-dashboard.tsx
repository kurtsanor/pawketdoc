import {
  IconPaw,
  IconClockHeart,
  IconAlertTriangle,
  IconVaccine,
  IconFileText,
  IconCalendar,
  IconArrowRight,
} from "@tabler/icons-react";

const stats = [
  {
    title: "Total Pets",
    value: 4,
    description: "Registered pets",
    icon: IconPaw,
    iconColor: "text-[#1D9E75]",
  },
  {
    title: "Vaccinations Due Soon",
    value: 2,
    description: "Within the next 30 days",
    icon: IconClockHeart,
    iconColor: "text-[#F5A623]",
  },
  {
    title: "Overdue Vaccinations",
    value: 1,
    description: "Requires immediate attention",
    icon: IconAlertTriangle,
    iconColor: "text-rose-600",
  },
];

const upcoming = [
  {
    pet: "Bella",
    vaccine: "Rabies",
    due: "3 days",
    urgent: true,
  },
  {
    pet: "Mochi",
    vaccine: "4-in-1",
    due: "7 days",
    urgent: false,
  },
  {
    pet: "Max",
    vaccine: "Deworming",
    due: "14 days",
    urgent: false,
  },
];

const records = [
  {
    pet: "Bella",
    action: "Rabies vaccination completed",
    date: "Today",
  },
  {
    pet: "Max",
    action: "General consultation",
    date: "Yesterday",
  },
  {
    pet: "Mochi",
    action: "Deworming completed",
    date: "Jul 25",
  },
];

export const PetOwnerDashboardPage = () => {
  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="opacity-80 text-lg">
            Welcome back! Here's an overview of your pets' health records.
          </p>
        </div>
        {/* Metric Cards */}
        <section className="mt-5 grid gap-4 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="flex flex-col justify-between rounded-md border border-neutral-200 bg-white p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium opacity-90 text-neutral-500">
                      {stat.title}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight">
                      {stat.value}
                    </h2>
                  </div>
                  <div
                    className={`rounded-md bg-neutral-100 p-2 ${stat.iconColor}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium opacity-40">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </section>
        {/* Bottom Sections */}
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Upcoming Vaccinations */}
          <div className="rounded-md border border-neutral-200 bg-white">
            <div className="flex justify-between p-4 items-center">
              <div className="flex items-center gap-2">
                <IconVaccine className="h-9 w-9 text-accent" />
                <div>
                  <h2 className="text-lg font-semibold">
                    Upcoming Vaccinations
                  </h2>
                  <p className="opacity-70">
                    Vaccinations due within the next 30 days.
                  </p>
                </div>
              </div>
              <IconArrowRight />
            </div>
            <div className="divide-y divide-gray-300 p-2">
              {upcoming.map((item) => (
                <div
                  key={item.pet}
                  className="flex items-center justify-between p-4 transition-colors hover:bg-[#F8FAFB]"
                >
                  <div>
                    <p className="font-semibold">{item.pet}</p>
                    <p className="opacity-70">{item.vaccine}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 text-sm font-medium ${
                      item.urgent
                        ? "bg-[#F5A623]/10 text-[#2D3748]"
                        : "bg-[#1D9E75]/10 text-[#1D9E75]"
                    }`}
                  >
                    <IconClockHeart className="h-3.5 w-3.5" />
                    Due in {item.due}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Recent Health Records */}
          <div className="rounded-md border border-neutral-200 bg-white">
            <div className="flex justify-between p-4 items-center">
              <div className="flex items-center gap-2">
                <IconFileText className="h-9 w-9 text-accent" />
                <div>
                  <h2 className="text-lg font-semibold">
                    Recent Health Records
                  </h2>
                  <p className="opacity-70">Latest visits and vaccinations.</p>
                </div>
              </div>
              <IconArrowRight />
            </div>
            <div className="divide-y divide-gray-300 p-2">
              {records.map((record) => (
                <div
                  key={`${record.pet}-${record.action}`}
                  className="flex items-center justify-between p-4 transition-colors hover:bg-[#F8FAFB]"
                >
                  <div>
                    <p className="font-semibold">{record.pet}</p>
                    <p className="opacity-70">{record.action}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-[#1A3C5E]/10 px-2.5 py-1 text-sm font-medium">
                    <IconCalendar className="h-3.5 w-3.5" />
                    {record.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
