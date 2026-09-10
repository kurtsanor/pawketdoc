import { Header } from "@/shared/components/header";
import { IconPaw, IconClockHeart, IconArrowRight } from "@tabler/icons-react";
import { MetricGrid } from "../components/metric-grid";
import { AppointmentList } from "../components/appointment-list";
import { RecordTable } from "../components/record-table";
import { useAnalytics } from "../hooks/useAnalytics";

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
      <div className="w-full max-w-6xl m-6">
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
            <section className="overflow-hidden rounded-md bg-white">
              <div className="flex items-center justify-between mb-2">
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
                  className="rounded p-1 transition-colors hover:border hover:border-neutral-200"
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
