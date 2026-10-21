import { Header } from "@/shared/components/header";
import { IconArrowRight } from "@tabler/icons-react";
import { MetricGrid } from "../components/metric-grid";
import { AppointmentList } from "../components/appointment-list";
import { RecordTable } from "../components/record-table";
import { useAnalytics } from "../hooks/useAnalytics";

/**
 * The PetOwnerDashboardPage component renders the dashboard for pet owners,
 * displaying key metrics, recent health records,
 * and upcoming appointments.
 *
 * @returns The rendered component.
 */
export const PetOwnerDashboardPage = () => {
  const { data, isLoading, isError } = useAnalytics();

  const stats = [
    {
      title: "Total Pets",
      value: data?.data?.totalPets.toString() || "0",
    },
    {
      title: "Vaccinations Due Soon",
      value: data?.data?.dueSoonCount.toString() || "0",
    },
  ];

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
      <div className="m-4 w-full max-w-6xl sm:m-6">
        {/* Header */}
        <div className="mb-6">
          <Header
            title="Dashboard"
            subtitle="Welcome back! Here's a quick summary of your pets' care and updates."
          />
        </div>

        {/* Main 2-Column Grid Layout */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* LEFT COLUMN (Spans 2 columns on desktop) */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            {/* Metric Cards */}
            <MetricGrid stats={stats} />

            {/* Recent Health Records */}
            <section className="min-w-0 overflow-hidden rounded-xl border-2 border-neutral-200 bg-white p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    Recent Health Records
                  </h2>
                  <p className="text-sm opacity-70">
                    Latest visits and completed treatments.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="View all health records"
                  className="rounded p-1 transition-colors hover:border-2 hover:border-neutral-200"
                >
                  <IconArrowRight className="h-5 w-5 opacity-70" />
                </button>
              </div>

              <RecordTable records={data?.data?.recentRecords || []} />
            </section>
          </div>

          {/* RIGHT COLUMN: Upcoming Appointments List Card */}
          <AppointmentList
            appointments={data?.data?.upcomingAppointments || []}
          />
        </div>
      </div>
    </div>
  );
};
