import {
  IconPaw,
  IconClockHeart,
  IconFileText,
  IconCalendar,
  IconArrowRight,
  IconCalendarEvent,
} from "@tabler/icons-react";

const stats = [
  {
    title: "Total Pets",
    value: "4",
    trend: "+2.90%",
    trendColor: "text-emerald-500",
    icon: IconPaw,
    iconColor: "text-accent",
  },
  {
    title: "Vaccinations Due Soon",
    value: "2",
    trend: "+1.20%",
    trendColor: "text-emerald-500",
    icon: IconClockHeart,
    iconColor: "text-accent",
  },
];

const upcomingAppointments = [
  {
    pet: "Bella",
    type: "Rabies Vaccination",
    date: "Aug 16, 2026",
    time: "10:00 AM",
    due: "In 3 days",
    urgent: true,
  },
  {
    pet: "Mochi",
    type: "4-in-1 Booster",
    date: "Aug 20, 2026",
    time: "02:30 PM",
    due: "In 7 days",
    urgent: false,
  },
  {
    pet: "Max",
    type: "Routine Deworming",
    date: "Aug 27, 2026",
    time: "11:15 AM",
    due: "In 14 days",
    urgent: false,
  },
  {
    pet: "Max",
    type: "Routine Deworming",
    date: "Aug 27, 2026",
    time: "11:15 AM",
    due: "In 14 days",
    urgent: false,
  },
];

const records = [
  {
    pet: "Bella",
    action: "Rabies vaccination completed",
    date: "Today",
    type: "Vaccination",
  },
  {
    pet: "Max",
    action: "General consultation",
    date: "Yesterday",
    type: "Consultation",
  },
  {
    pet: "Mochi",
    action: "Deworming completed",
    date: "Jul 25",
    type: "Deworming",
  },
];

export const PetOwnerDashboardPage = () => {
  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-lg opacity-80">
            Welcome back! Here's an overview of your pets' health records.
          </p>
        </div>

        {/* Main 2-Column Grid Layout */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* LEFT COLUMN (Spans 2 columns on desktop) */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            {/* Metric Cards */}
            <section className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.title}
                    className="flex items-center gap-4 rounded-md border border-neutral-200 bg-white p-5"
                  >
                    {/* Left Icon */}
                    <div className="shrink-0">
                      <Icon className={`h-10 w-10 ${stat.iconColor}`} />
                    </div>

                    {/* Right Details Stack */}
                    <div className="flex flex-col justify-center">
                      <span className="text-sm font-medium text-neutral-400">
                        {stat.title}
                      </span>
                      <span className="text-2xl font-bold tracking-tight text-neutral-800">
                        {stat.value}
                      </span>
                      {stat.trend && (
                        <span
                          className={`text-xs font-semibold ${stat.trendColor}`}
                        >
                          {stat.trend}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Recent Health Records (Table styling matched to UserManagementPage) */}
            <section className="overflow-hidden rounded-md bg-white">
              <div className="flex items-center justify-between p-4 pl-0 pt-0">
                <div>
                  <h2 className="text-lg font-semibold">
                    Recent Health Records
                  </h2>
                  <p className="text-sm opacity-70">
                    Latest visits and completed treatments.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="View all health records"
                  className="rounded p-1 transition-colors hover:border hover:border-neutral-200"
                >
                  <IconArrowRight className="h-5 w-5 opacity-70" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full rounded-md">
                  <thead className="bg-off-white">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-sm font-semibold text-zinc-500">
                        Pet
                      </th>
                      <th className="px-4 py-3.5 text-left text-sm font-semibold text-zinc-500">
                        Action / Service
                      </th>
                      <th className="px-4 py-3.5 text-right text-sm font-semibold text-zinc-500">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 bg-white">
                    {records.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="px-4 py-10 text-center text-sm text-zinc-500"
                        >
                          No health records found.
                        </td>
                      </tr>
                    ) : (
                      records.map((record) => (
                        <tr
                          key={`${record.pet}-${record.action}`}
                          className="hover:bg-off-white cursor-pointer transition-colors"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-off-white text-zinc-700">
                                <IconFileText size={20} />
                              </div>
                              <span className="font-semibold text-zinc-900">
                                {record.pet}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-zinc-600">
                            {record.action}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className="inline-flex items-center gap-1 text-sm text-zinc-500">
                              <IconCalendar className="h-3.5 w-3.5" />
                              {record.date}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Upcoming Appointments List Card */}
          <aside className="lg:col-span-1">
            <div className="h-full rounded-md border border-neutral-200 bg-white p-4">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">Upcoming events</h2>
                </div>
                <button
                  type="button"
                  aria-label="View all appointments"
                  className="rounded p-1 transition-colors hover:bg-neutral-100"
                >
                  <IconArrowRight className="h-5 w-5 opacity-70" />
                </button>
              </div>

              {/* Clean Outline Cards List */}
              <div className="space-y-3">
                {upcomingAppointments.map((item, idx) => (
                  <div
                    key={`${item.pet}-${idx}`}
                    className={`rounded-md border bg-white p-3 shadow-sm ${
                      item.urgent ? "border-yellow-300" : "border-neutral-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-neutral-900">
                        {item.pet}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border bg-white px-2 py-0.5 text-xs font-medium ${
                          item.urgent
                            ? "border-yellow-300 text-yellow-600"
                            : "border-neutral-200 text-neutral-600"
                        }`}
                      >
                        <IconClockHeart className="h-3 w-3" />
                        {item.due}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-neutral-800">
                      {item.type}
                    </p>

                    <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500">
                      <IconCalendar className="h-3.5 w-3.5 opacity-70" />
                      <span>
                        {item.date} • {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
