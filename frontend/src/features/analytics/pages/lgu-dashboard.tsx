import { Header } from "@/shared/components/header";
import {
  IconPaw,
  IconVaccine,
  IconAlertCircle,
  IconCircleCheck,
  IconMapPin,
} from "@tabler/icons-react";
import { useLguAnalytics } from "../hooks/useLguAnalytics";

export const LGUDashboardPage = () => {
  const { data, isLoading, isError } = useLguAnalytics();
  const analytics = data?.data;

  const statsList = [
    {
      title: "Total Registered Pets",
      value: analytics?.totalPets.toString() || "0",
      icon: IconPaw,
    },
    {
      title: "Vaccinated Pets",
      value: analytics?.vaccinatedPets.toString() || "0",
      icon: IconCircleCheck,
      iconColor: "text-emerald-500",
    },
    {
      title: "Unvaccinated Pets",
      value: analytics?.unvaccinatedPets.toString() || "0",
      icon: IconAlertCircle,
      iconColor: "text-rose-500",
    },
    {
      title: "Coverage Rate",
      value: `${analytics?.coverageRate || 0}%`,
      icon: IconVaccine,
    },
  ];

  const vaccineBreakdown = analytics?.vaccineBreakdown || [];
  const speciesBreakdown = analytics?.speciesBreakdown || [];

  if (isLoading) {
    return <div className="flex w-full justify-center">Loading...</div>;
  }

  if (isError) {
    return (
      <div className="flex w-full justify-center">
        Error occurred while fetching analytics data.
      </div>
    );
  }

  return (
    <div className="flex w-full justify-center">
      <div className="flex flex-col w-full max-w-6xl m-6 gap-6 pb-12">
        {/* Page Header */}
        <Header
          title="LGU Dashboard"
          subtitle="Overview of your local pet vaccination efforts."
        />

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
              {analytics?.vaccinatedPets || 0} of {analytics?.totalPets || 0}{" "}
              pets vaccinated
            </span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-2.5 rounded-full bg-emerald-500 transition-all"
              style={{ width: `${analytics?.coverageRate || 0}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>0%</span>
            <span className="text-emerald-600 font-semibold">
              {analytics?.coverageRate || 0}% total coverage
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
              {speciesBreakdown.map((species) => (
                <div
                  key={species.species}
                  className="flex flex-col gap-3 bg-white"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-zinc-900">
                        {species.species}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-zinc-500">
                      {species.total} total
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="border border-neutral-200 rounded-md p-2.5 text-center bg-white shadow-sm">
                      <p className="text-2xl font-bold text-accent">
                        {species.vaccinated}
                      </p>
                      <p className="text-sm font-medium text-zinc-500">
                        Vaccinated
                      </p>
                    </div>
                    <div className="border border-neutral-200 rounded-md p-2.5 text-center bg-white shadow-sm">
                      <p className="text-2xl font-bold text-rose-700">
                        {species.unvaccinated}
                      </p>
                      <p className="text-sm font-medium text-zinc-500">
                        Unvaccinated
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
