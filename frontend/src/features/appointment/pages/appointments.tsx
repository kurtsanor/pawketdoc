import { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { IconFilter, IconPlus } from "@tabler/icons-react";
import {
  Calendar,
  momentLocalizer,
  type View,
  Views,
} from "react-big-calendar";
import { AppointmentModal } from "../components/modals/appointment-modal";
import moment from "moment";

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

const parseLocalDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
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

const localizer = momentLocalizer(moment);

/**
 * The PetAppointmentsPage component renders the appointments page for pet owners,
 * allowing them to view, add, and manage their pet's appointments.
 *
 * @returns The rendered PetAppointmentsPage component.
 */
export const PetAppointmentsPage = () => {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);
  const [selectedDate, setSelectedDate] = useState<Date>(
    new Date("2026-08-18"),
  );
  const [currentView, setCurrentView] = useState<View>(Views.MONTH);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formState, setFormState] = useState<AppointmentFormState>(() =>
    getFormDefaults(new Date("2026-08-18")),
  );

  const openNewAppointmentModal = (targetDate: Date = selectedDate) => {
    setFormState(getFormDefaults(targetDate));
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

    const createdDate = parseLocalDate(formState.date);
    setSelectedDate(createdDate);
  };

  const calendarEvents = appointments.map((appointment) => {
    const startDate = parseLocalDate(appointment.date);
    return {
      id: appointment.id,
      title: `${appointment.time} - ${appointment.title}`,
      start: startDate,
      end: startDate,
      allDay: true,
      resource: appointment,
    };
  });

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
            onClick={() => openNewAppointmentModal()}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <IconPlus size={20} />
            Add Reminder
          </button>
        </div>
      </div>

      <div className="min-h-150 w-full bg-white">
        <Calendar
          localizer={localizer}
          events={calendarEvents}
          date={selectedDate}
          view={currentView}
          onNavigate={(newDate) => setSelectedDate(newDate)}
          onView={(newView) => setCurrentView(newView)}
          selectable
          onSelectSlot={(slotInfo) => {
            openNewAppointmentModal(slotInfo.start);
          }}
          startAccessor="start"
          endAccessor="end"
        />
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
