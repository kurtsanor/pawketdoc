import { useMemo, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import {
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconFilter,
  IconMapPin,
  IconPlus,
  IconStethoscope,
} from "@tabler/icons-react";
import { AppointmentModal } from "../components/modals/appointment-modal";

type AppointmentStatus = "upcoming" | "completed" | "cancelled";
type AppointmentType = "checkup" | "vaccination" | "follow-up" | "consultation";

interface Appointment {
  id: string;
  title: string;
  type: AppointmentType;
  status: AppointmentStatus;
  date: string;
  time: string;
  clinic: string;
  location: string;
  vet: string;
  contact: string;
  duration: string;
  notes: string;
}

interface AppointmentFormState {
  title: string;
  date: string;
  time: string;
  clinic: string;
  notes: string;
}

const appointmentTypeConfig: Record<
  AppointmentType,
  { label: string; color: string; bg: string }
> = {
  checkup: {
    label: "Checkup",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
  },
  vaccination: {
    label: "Vaccination",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
  },
  "follow-up": {
    label: "Follow-up",
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
  },
  consultation: {
    label: "Consultation",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
  },
};

const appointmentStatusConfig: Record<
  AppointmentStatus,
  { label: string; color: string; bg: string }
> = {
  upcoming: {
    label: "Upcoming",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
  },
  completed: {
    label: "Completed",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
  },
  cancelled: {
    label: "Cancelled",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
  },
};

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const toISODate = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const getDaysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

const getFirstDayOfMonth = (year: number, month: number) =>
  new Date(year, month, 1).getDay();

const parseTimeValue = (time: string) => {
  const [timePart, meridiem] = time.split(" ");
  if (!timePart) return new Date("2024-01-01T09:00:00");

  const [hours, minutes] = timePart.split(":").map(Number);
  let hour = hours;

  if (meridiem?.toLowerCase() === "pm" && hour < 12) hour += 12;
  if (meridiem?.toLowerCase() === "am" && hour === 12) hour = 0;

  const parsed = new Date("2024-01-01T00:00:00");
  parsed.setHours(hour, minutes, 0, 0);
  return parsed;
};

const getFormDefaults = (date: Date): AppointmentFormState => ({
  title: "",
  date: toISODate(date),
  time: "09:00 AM",
  clinic: "",
  notes: "",
});

const initialAppointments: Appointment[] = [
  {
    id: "1",
    title: "Routine wellness exam",
    type: "checkup",
    status: "upcoming",
    date: "2026-08-18",
    time: "09:30 AM",
    clinic: "Pawfect Care Veterinary Clinic",
    location: "Makati City, Metro Manila",
    vet: "Dr. Maria Santos",
    contact: "+63 917 123 4567",
    duration: "30 minutes",
    notes:
      "Annual health exam and general wellness assessment. Bring Mikado's vaccination records if available.",
  },
  {
    id: "2",
    title: "Vaccination booster",
    type: "vaccination",
    status: "upcoming",
    date: "2026-08-29",
    time: "02:00 PM",
    clinic: "Makati Animal Medical Center",
    location: "Poblacion, Makati",
    vet: "Dr. Juan Reyes",
    contact: "+63 919 765 4321",
    duration: "45 minutes",
    notes:
      "Annual booster shot for rabies and FVRCP. Mikado may be slightly restless on arrival, so keep him calm.",
  },
  {
    id: "3",
    title: "Post-surgery follow-up",
    type: "follow-up",
    status: "completed",
    date: "2026-07-12",
    time: "11:15 AM",
    clinic: "Pawfect Care Veterinary Clinic",
    location: "Makati City, Metro Manila",
    vet: "Dr. Maria Santos",
    contact: "+63 917 123 4567",
    duration: "20 minutes",
    notes:
      "Wound healing is progressing well. Continue monitoring for any signs of irritation or swelling.",
  },
  {
    id: "4",
    title: "Nutrition consultation",
    type: "consultation",
    status: "cancelled",
    date: "2026-06-22",
    time: "10:00 AM",
    clinic: "Pet Wellness Hub",
    location: "Quezon City",
    vet: "Dr. Carla Lim",
    contact: "+63 920 555 0101",
    duration: "40 minutes",
    notes:
      "Appointment was cancelled by the clinic due to a scheduling conflict. A new slot will be sent by email.",
  },
];

/**
 * The PetAppointmentsPage component renders the appointments page for a pet, allowing users to view, add, and manage appointments in a calendar format.
 * @returns The rendered component.
 */
export const PetAppointmentsPage = () => {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formState, setFormState] = useState<AppointmentFormState>(() =>
    getFormDefaults(new Date()),
  );

  const monthDays = useMemo(() => {
    const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);
    const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
    const blanks = Array.from({ length: firstDay }, (_, index) => ({
      key: `blank-${index}`,
      kind: "blank" as const,
      value: null,
    }));

    const days = Array.from({ length: daysInMonth }, (_, index) => ({
      key: `day-${index + 1}`,
      kind: "day" as const,
      value: index + 1,
    }));

    return [...blanks, ...days];
  }, [calendarMonth, calendarYear]);

  const selectedDayAppointments = appointments.filter(
    (appointment) => appointment.date === toISODate(selectedDate),
  );

  const goToPrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((year) => year - 1);
      return;
    }

    setCalendarMonth((month) => month - 1);
  };

  const goToNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((year) => year + 1);
      return;
    }

    setCalendarMonth((month) => month + 1);
  };

  const openAppointmentForm = (day: number) => {
    const date = new Date(calendarYear, calendarMonth, day);
    setSelectedDate(date);
    setFormState(getFormDefaults(date));
    setIsFormOpen(true);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!formState.title.trim()) {
      return;
    }

    const newAppointment: Appointment = {
      id: `${Date.now()}`,
      title: formState.title.trim(),
      type: "checkup",
      status: "upcoming",
      date: formState.date,
      time: formState.time,
      clinic: formState.clinic.trim() || "Pawfect Care Veterinary Clinic",
      location: "Makati City, Metro Manila",
      vet: "Dr. Maria Santos",
      contact: "+63 917 000 0000",
      duration: "30 minutes",
      notes: formState.notes.trim() || "Reminder scheduled for Mikado.",
    };

    setAppointments((current) =>
      [...current, newAppointment].sort((a, b) => a.date.localeCompare(b.date)),
    );
    setIsFormOpen(false);
    setSelectedDate(new Date(formState.date));
  };

  return (
    <div className="flex w-full max-w-5xl flex-col gap-5 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Appointments</h1>
          <p className="text-lg text-zinc-500">
            Viewing appointments for{" "}
            <span className="font-medium text-zinc-700">Mikado</span>
          </p>
        </div>

        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50">
            <IconFilter size={20} />
            Filter
          </button>
          <button
            onClick={() => {
              const date = new Date(selectedDate);
              setFormState(getFormDefaults(date));
              setIsFormOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <IconPlus size={20} />
            Add Reminder
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-md border border-neutral-200 bg-white p-4">
          <div className="mb-4 flex items-center justify-between">
            <button
              onClick={goToPrevMonth}
              className="rounded-md border border-zinc-200 p-2 text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-800"
              aria-label="Previous month"
            >
              <IconChevronLeft size={18} />
            </button>
            <h2 className="text-xl font-semibold text-zinc-800">
              {monthNames[calendarMonth]} {calendarYear}
            </h2>
            <button
              onClick={goToNextMonth}
              className="rounded-md border border-zinc-200 p-2 text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-800"
              aria-label="Next month"
            >
              <IconChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium uppercase tracking-wide text-zinc-400">
            {weekdays.map((day) => (
              <div key={day} className="py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {monthDays.map((dayCell) => {
              if (dayCell.kind === "blank") {
                return (
                  <div
                    key={dayCell.key}
                    className="h-20 rounded-md bg-zinc-50"
                  />
                );
              }

              const day = dayCell.value as number;
              const date = new Date(calendarYear, calendarMonth, day);
              const isoDate = toISODate(date);
              const appointmentsForDay = appointments.filter(
                (appointment) => appointment.date === isoDate,
              );
              const isToday = isoDate === toISODate(new Date());
              const isSelected = isoDate === toISODate(selectedDate);

              return (
                <button
                  key={dayCell.key}
                  type="button"
                  onClick={() => openAppointmentForm(day)}
                  className={`relative flex h-20 flex-col items-start justify-between rounded-md border p-2 text-left transition-all ${
                    isSelected
                      ? "border-accent bg-accent/5"
                      : "border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50"
                  } ${isToday ? "ring-1 ring-inset ring-accent/30" : ""}`}
                >
                  <span
                    className={`text-sm font-medium ${
                      isToday ? "text-accent" : "text-zinc-700"
                    }`}
                  >
                    {day}
                  </span>

                  {appointmentsForDay.length > 0 && (
                    <div className="flex w-full flex-wrap gap-1">
                      {appointmentsForDay.slice(0, 2).map((appointment) => (
                        <span
                          key={`${isoDate}-${appointment.id}`}
                          className={`inline-block h-2 w-2 rounded-full ${
                            appointment.type === "vaccination"
                              ? "bg-emerald-500"
                              : appointment.type === "follow-up"
                                ? "bg-purple-500"
                                : appointment.type === "consultation"
                                  ? "bg-amber-500"
                                  : "bg-blue-500"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border border-neutral-200 bg-white p-4">
          <h2 className="mb-3 text-lg font-semibold text-zinc-800">
            {formatDate(toISODate(selectedDate))}
          </h2>

          {selectedDayAppointments.length === 0 ? (
            <div className="rounded-md border border-dashed border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-500">
              No appointments scheduled for this date. Select a date to add one.
            </div>
          ) : (
            <div className="space-y-3">
              {selectedDayAppointments.map((appointment) => {
                const typeConfig = appointmentTypeConfig[appointment.type];
                const statusConfig =
                  appointmentStatusConfig[appointment.status];

                return (
                  <div
                    key={appointment.id}
                    className="rounded-md border border-neutral-200 bg-zinc-50 p-3"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-medium text-zinc-800">
                        {appointment.title}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${typeConfig.bg} ${typeConfig.color}`}
                      >
                        {typeConfig.label}
                      </span>
                    </div>
                    <div className="space-y-1 text-xs text-zinc-500">
                      <div className="flex items-center gap-2">
                        <IconClock size={12} />
                        {appointment.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <IconStethoscope size={12} />
                        {appointment.vet}
                      </div>
                      <div className="flex items-center gap-2">
                        <IconMapPin size={12} />
                        {appointment.clinic}
                      </div>
                    </div>
                    <div className="mt-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusConfig.bg} ${statusConfig.color}`}
                      >
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <AppointmentModal
        isOpen={isFormOpen}
        formState={formState}
        onClose={() => setIsFormOpen(false)}
        onFormStateChange={setFormState}
        onSubmit={handleSubmit}
        formatDate={formatDate}
        toISODate={toISODate}
        parseTimeValue={parseTimeValue}
      />
    </div>
  );
};
