import {
  IconPaw,
  IconVaccine,
  IconAlertCircle,
  IconCircleCheck,
  IconMapPin,
  IconCalendar,
  IconDog,
  IconCat,
  IconShieldCheck,
} from "@tabler/icons-react";

export const LGUDashboardPage = () => {
  const statsList = [
    {
      title: "Total Registered Pets",
      value: "142",
      trend: "+8.4%",
      trendColor: "text-emerald-500",
      icon: IconPaw,
      iconColor: "text-blue-500",
    },
    {
      title: "Vaccinated Pets",
      value: "98",
      trend: "+5.1%",
      trendColor: "text-emerald-500",
      icon: IconCircleCheck,
      iconColor: "text-emerald-500",
    },
    {
      title: "Unvaccinated Pets",
      value: "44",
      trend: "-2.3%",
      trendColor: "text-emerald-500",
      icon: IconAlertCircle,
      iconColor: "text-rose-500",
    },
    {
      title: "Coverage Rate",
      value: "69%",
      trend: "+3.2%",
      trendColor: "text-emerald-500",
      icon: IconVaccine,
      iconColor: "text-blue-500",
    },
  ];

  const vaccineBreakdown = [
    {
      name: "Anti-Rabies",
      vaccinated: 98,
      total: 115,
      rate: 85,
    },
    {
      name: "5-in-1 Vaccine",
      vaccinated: 76,
      total: 115,
      rate: 66,
    },
    {
      name: "Cat Vaccines",
      vaccinated: 18,
      total: 27,
      rate: 67,
    },
    {
      name: "Deworming",
      vaccinated: 60,
      total: 142,
      rate: 42,
    },
  ];

  const recentActivity = [
    {
      petName: "Canine",
      vaccine: "Anti-Rabies",
      date: "May 1, 2025",
      status: "vaccinated",
    },
    {
      petName: "Feline",
      vaccine: "Feline Core Vaccine",
      date: "Apr 28, 2025",
      status: "vaccinated",
    },
    {
      petName: "Canine",
      vaccine: "5-in-1 Booster",
      date: "Apr 25, 2025",
      status: "overdue",
    },
    {
      petName: "Canine",
      vaccine: "Anti-Rabies",
      date: "Apr 20, 2025",
      status: "vaccinated",
    },
    {
      petName: "Feline",
      vaccine: "Routine Deworming",
      date: "Apr 18, 2025",
      status: "overdue",
    },
  ];

  return (
    <div className="flex w-full justify-center min-h-screen">
      <div className="flex flex-col w-full max-w-5xl p-4 md:p-6 gap-6 pb-12">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
              LGU Dashboard
            </h1>
            <div className="flex items-center gap-1.5 text-zinc-500 mt-1 text-sm font-medium">
              <IconMapPin size={16} className="text-zinc-400" />
              <span>Makati City, Metro Manila</span>
            </div>
          </div>
        </div>

        {/* Metric Cards Row */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsList.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="flex items-center gap-4 rounded-md border border-neutral-200 bg-white p-4"
              >
                <div className="shrink-0">
                  <Icon className={`h-9 w-9 ${stat.iconColor}`} />
                </div>
                <div className="flex flex-col justify-center min-w-0">
                  <span className="text-sm font-medium text-neutral-400 truncate">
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

        {/* Coverage Progress Bar */}
        <div className="border border-neutral-200 bg-white rounded-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-zinc-900 text-lg">
                Overall Vaccination Coverage
              </h2>
              <p className="text-sm text-zinc-500">
                Community immunization progress towards local targets.
              </p>
            </div>
            <span className="text-sm font-medium text-zinc-500">
              98 of 142 pets vaccinated
            </span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-2.5 rounded-full bg-emerald-500 transition-all"
              style={{ width: `69%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>0%</span>
            <span className="text-emerald-600 font-semibold">
              69% total coverage
            </span>
            <span>100%</span>
          </div>
        </div>

        {/* Two Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vaccine Breakdown */}
          <div className="border border-neutral-200 bg-white rounded-md p-4 flex flex-col gap-4">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Breakdown by Vaccine Type
              </h2>
              <p className="text-sm text-zinc-500">
                Immunization rates per treatment type.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {vaccineBreakdown.map((vaccine) => (
                <div key={vaccine.name} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-zinc-700">
                      {vaccine.name}
                    </span>
                    <span className="text-zinc-500">
                      {vaccine.vaccinated}/{vaccine.total} —{" "}
                      <span
                        className={`font-semibold ${
                          vaccine.rate >= 80
                            ? "text-accent"
                            : vaccine.rate >= 60
                              ? "text-amber-600"
                              : "text-rose-600"
                        }`}
                      >
                        {vaccine.rate}%
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        vaccine.rate >= 80
                          ? "bg-accent"
                          : vaccine.rate >= 60
                            ? "bg-amber-500"
                            : "bg-rose-500"
                      }`}
                      style={{ width: `${vaccine.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Species Breakdown */}
          <div className="border border-neutral-200 bg-white rounded-md p-4 flex flex-col gap-4">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Breakdown by Species
              </h2>
              <p className="text-sm text-zinc-500">
                Vaccination counts split by animal type.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {/* Dogs Card */}
              <div className="flex flex-col gap-3 bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-900">Dogs</span>
                  </div>
                  <span className="text-xs font-medium text-zinc-500">
                    115 total
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="border border-neutral-200 rounded-md p-2.5 text-center bg-white shadow-sm">
                    <p className="text-2xl font-bold text-accent">98</p>
                    <p className="text-sm font-medium text-zinc-500">
                      Vaccinated
                    </p>
                  </div>
                  <div className="border border-neutral-200 rounded-md p-2.5 text-center bg-white shadow-sm">
                    <p className="text-2xl font-bold text-rose-700">17</p>
                    <p className="text-sm font-medium text-zinc-500">
                      Unvaccinated
                    </p>
                  </div>
                </div>
              </div>

              {/* Cats Card */}
              <div className="flex flex-col gap-3 bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-900">Cats</span>
                  </div>
                  <span className="text-xs font-medium text-zinc-500">
                    27 total
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="border border-neutral-200 rounded-md p-2.5 text-center bg-white shadow-sm">
                    <p className="text-2xl font-bold text-accent">18</p>
                    <p className="text-sm font-medium text-zinc-500">
                      Vaccinated
                    </p>
                  </div>
                  <div className="border border-neutral-200 rounded-md p-2.5 text-center bg-white shadow-sm">
                    <p className="text-2xl font-bold text-rose-700">9</p>
                    <p className="text-sm font-medium text-zinc-500">
                      Unvaccinated
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
