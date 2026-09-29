import { Header } from "@/shared/components/header";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLguAnalytics } from "../hooks/useLguAnalytics";
import { useAuth } from "@/features/auth/hooks/useAuth";

export const LGUDashboardPage = () => {
  const { data, isLoading, isError } = useLguAnalytics();
  const { data: authResponse } = useAuth();
  const analytics = data?.data;
  const userLocation = authResponse?.data.location;

  const vaccineBreakdown = analytics?.vaccineBreakdown || [];
  const speciesBreakdown = analytics?.speciesBreakdown || [];
  const statsList = [
    {
      title: "Total Registered Pets",
      value: analytics?.totalPets.toString() || "0",
      chartData: speciesBreakdown.map((item) => ({ value: item.total })),
      chartColor: "#0f766e",
    },
    {
      title: "Vaccinated Pets",
      value: analytics?.vaccinatedPets.toString() || "0",
      chartData: speciesBreakdown.map((item) => ({ value: item.vaccinated })),
      chartColor: "#10b981",
    },
    {
      title: "Unvaccinated Pets",
      value: analytics?.unvaccinatedPets.toString() || "0",
      chartData: speciesBreakdown.map((item) => ({ value: item.unvaccinated })),
      chartColor: "#f43f5e",
    },
  ];

  const vaccinationStatus = [
    { name: "Vaccinated", value: analytics?.vaccinatedPets || 0 },
    { name: "Unvaccinated", value: analytics?.unvaccinatedPets || 0 },
  ];
  const statusColors = ["#10b981", "#f43f5e"];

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
      <div className="flex flex-col w-full max-w-6xl m-6 gap-6">
        {/* Page Header */}
        <Header
          title="Dashboard"
          subtitle={`Overview of pet vaccination efforts in ${userLocation || "your municipality"}.`}
        />

        {/* Dashboard summary: KPI cards on top and coverage across the middle */}
        <section className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {statsList.map((stat) => {
              return (
                <div
                  key={stat.title}
                  className="flex min-h-36 flex-col bg-white"
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="text-sm font-medium text-neutral-400">
                      {stat.title}
                    </span>
                    <span className="mt-2 text-4xl font-bold tracking-tight text-neutral-800">
                      {stat.value}
                    </span>
                  </div>
                  <div className="mt-4 h-14 w-full" aria-hidden="true">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={stat.chartData}>
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke={stat.chartColor}
                          fill={stat.chartColor}
                          fillOpacity={0.14}
                          strokeWidth={2}
                          isAnimationActive={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Overall coverage chart */}
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">
              Overall Vaccination Coverage
            </h2>
            <p className="text-sm text-zinc-500">
              Community immunization progress across registered pets.
            </p>
            <div className="mt-1 flex min-w-0 flex-col rounded-md border border-neutral-200 bg-white p-4">
              <div className="mt-0 flex items-end gap-2">
                <span className="text-4xl font-bold tracking-tight text-zinc-900">
                  {analytics?.coverageRate || 0}%
                </span>
                <span className="mb-1 text-sm text-zinc-500">covered</span>
              </div>
              <p className="mt-2 text-sm text-zinc-500">
                {analytics?.vaccinatedPets || 0} of {analytics?.totalPets || 0}{" "}
                pets vaccinated
              </p>
              <div className="mt-2 h-56 min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={vaccinationStatus}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="62%"
                      outerRadius="86%"
                      paddingAngle={3}
                      stroke="none"
                    >
                      {vaccinationStatus.map((entry, index) => (
                        <Cell key={entry.name} fill={statusColors[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={24} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        {/* Two Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vaccine rate chart */}
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">
              Coverage by Vaccine Type
            </h2>
            <p className="text-sm text-zinc-500">
              Percentage of registered pets covered by each treatment.
            </p>
            <div className="mt-1 h-64 min-w-0 rounded-md border border-neutral-200 bg-white p-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={vaccineBreakdown}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} unit="%" />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={82}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip formatter={(value) => [`${value}%`, "Coverage"]} />
                  <Bar dataKey="rate" fill="#14b8a6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Species comparison chart */}
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">
              Vaccination by Species
            </h2>
            <p className="text-sm text-zinc-500">
              Vaccinated and unvaccinated pets by animal type.
            </p>
            <div className="mt-1 h-64 min-w-0 rounded-md border border-neutral-200 bg-white p-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={speciesBreakdown}
                  margin={{ top: 4, right: 8, left: -16, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="species" tickLine={false} axisLine={false} />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="vaccinated"
                    name="Vaccinated"
                    stackId="pets"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="unvaccinated"
                    name="Unvaccinated"
                    stackId="pets"
                    fill="#f43f5e"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
