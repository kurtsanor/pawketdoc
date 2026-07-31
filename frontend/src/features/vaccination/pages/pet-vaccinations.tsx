import {
  IconPlus,
  IconFilter,
  IconCircleCheck,
  IconAlertCircle,
  IconClock,
  IconVaccine,
} from "@tabler/icons-react";

type VaccinationStatus = "up-to-date" | "due-soon" | "overdue";
type VerificationStatus = "verified" | "unverified";

interface Vaccination {
  id: string;
  vaccineName: string;
  dateAdministered: string;
  nextDueDate: string;
  verificationStatus: VerificationStatus;
  administeredBy: string;
}

const getStatus = (nextDueDate: string): VaccinationStatus => {
  const today = new Date();
  const due = new Date(nextDueDate);
  const daysLeft = Math.ceil(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 7) return "due-soon";
  return "up-to-date";
};

const getDaysLabel = (nextDueDate: string): string => {
  const today = new Date();
  const due = new Date(nextDueDate);
  const daysLeft = Math.ceil(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (daysLeft < 0) return `${Math.abs(daysLeft)} days overdue`;
  if (daysLeft === 0) return "Due today";
  if (daysLeft <= 7) return `Due in ${daysLeft} days`;
  return `Due in ${daysLeft} days`;
};

const statusConfig: Record<
  VaccinationStatus,
  {
    label: string;
    badge: string;
    dot: string;
    icon: React.ReactNode;
  }
> = {
  "up-to-date": {
    label: "Up to date",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    icon: <IconCircleCheck size={13} />,
  },
  "due-soon": {
    label: "Due soon",
    badge: "bg-yellow-50 text-yellow-700 border-yellow-200",
    dot: "bg-yellow-500",
    icon: <IconClock size={13} />,
  },
  overdue: {
    label: "Overdue",
    badge: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
    icon: <IconAlertCircle size={13} />,
  },
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const PetVaccinationsPage = () => {
  const vaccinations: Vaccination[] = [
    {
      id: "1",
      vaccineName: "Anti-Rabies Vaccine",
      dateAdministered: "2025-01-15",
      nextDueDate: "2026-01-15",
      verificationStatus: "verified",
      administeredBy: "Dr. Maria Santos",
    },
    {
      id: "2",
      vaccineName: "5-in-1 Vaccine (FVRCP)",
      dateAdministered: "2025-01-15",
      nextDueDate: "2025-07-25",
      verificationStatus: "verified",
      administeredBy: "Dr. Maria Santos",
    },
    {
      id: "3",
      vaccineName: "Deworming",
      dateAdministered: "2025-02-01",
      nextDueDate: "2025-05-01",
      verificationStatus: "unverified",
      administeredBy: "Owner",
    },
    {
      id: "4",
      vaccineName: "Flea and Tick Prevention",
      dateAdministered: "2024-11-10",
      nextDueDate: "2025-02-10",
      verificationStatus: "verified",
      administeredBy: "Dr. Juan Reyes",
    },
  ];

  const upToDate = vaccinations.filter(
    (v) => getStatus(v.nextDueDate) === "up-to-date",
  ).length;
  const dueSoon = vaccinations.filter(
    (v) => getStatus(v.nextDueDate) === "due-soon",
  ).length;
  const overdue = vaccinations.filter(
    (v) => getStatus(v.nextDueDate) === "overdue",
  ).length;

  return (
    <div className="flex flex-col w-full max-w-5xl gap-5 p-4">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Vaccinations</h1>
          <p className="text-zinc-500 text-lg">
            Viewing vaccinations for{" "}
            <span className="font-medium text-zinc-700">Mikado</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
            <IconFilter size={20} />
            Filter
          </button>
          <button className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors">
            <IconPlus size={20} />
            Add Vaccination
          </button>
        </div>
      </div>

      {/* Timeline */}
      {vaccinations.length === 0 ? (
        <div className="border border-neutral-200 rounded-md p-10 text-center text-zinc-400 text-sm">
          No vaccination records found. Add the first vaccination for Mikado.
        </div>
      ) : (
        <div className="flex flex-col">
          {vaccinations.map((vaccination, index) => {
            const status = getStatus(vaccination.nextDueDate);
            const sc = statusConfig[status];
            const isVerified = vaccination.verificationStatus === "verified";
            const isLast = index === vaccinations.length - 1;

            return (
              <div key={vaccination.id} className="flex gap-0">
                {/* Left — Date Administered */}
                <div className="w-24 shrink-0 flex flex-col items-end pt-3.5 pr-4">
                  <span className="text-xs font-medium text-zinc-500 text-right leading-tight">
                    {formatDate(vaccination.dateAdministered)}
                  </span>
                </div>

                {/* Center — Dot and Line */}
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-none shadow-md shrink-0 mt-3 z-10 ${sc.dot}`}
                  />
                  {!isLast && (
                    <div className="w-0.5 flex-1 bg-neutral-200 mt-1" />
                  )}
                </div>

                {/* Right — Card */}
                <div className="flex-1 pl-4 pb-6">
                  <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-3 hover:shadow-sm transition-shadow">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Vaccine Name */}
                        <div className="flex items-center gap-2">
                          <IconVaccine
                            size={16}
                            className="text-zinc-500 shrink-0"
                          />
                          <span className="font-semibold text-zinc-800">
                            {vaccination.vaccineName}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full border ${
                          isVerified
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-yellow-50 text-yellow-700 border-yellow-200"
                        }`}
                      >
                        {isVerified ? (
                          <IconCircleCheck size={12} />
                        ) : (
                          <IconAlertCircle size={12} />
                        )}
                        {isVerified ? "Verified" : "Unverified"}
                      </span>
                    </div>

                    {/* Due Date Row */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1.5 text-zinc-500">
                        <IconClock size={14} />
                        <span>
                          Next due:{" "}
                          <span className="font-medium text-zinc-700">
                            {formatDate(vaccination.nextDueDate)}
                          </span>
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          status === "overdue"
                            ? "text-red-600"
                            : status === "due-soon"
                              ? "text-yellow-600"
                              : "text-emerald-600"
                        }`}
                      >
                        {getDaysLabel(vaccination.nextDueDate)}
                      </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between text-sm text-zinc-400 pt-2 border-t border-neutral-100">
                      <span>
                        {isVerified ? "Administered" : "Recorded"} by{" "}
                        <span className="font-medium text-zinc-600">
                          {vaccination.administeredBy}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
