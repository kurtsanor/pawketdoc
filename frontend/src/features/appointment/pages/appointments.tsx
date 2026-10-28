import { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import "react-big-calendar/lib/css/react-big-calendar.css";
import {
  Calendar,
  momentLocalizer,
  type View,
  Views,
} from "react-big-calendar";
import { AppointmentModal } from "../components/modals/appointment-modal";
import moment from "moment";
import { Header } from "@/shared/components/header";
import CalendarToolbar from "@/shared/components/calendar-toolbar";
import { useAppointments } from "../hooks/useAppointments";
import { useParams } from "react-router-dom";
import type { Appointment } from "../types/appointment.types";
import { AppointmentDetailsModal } from "../components/modals/appointment-details-modal";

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
  time: "09:00",
  clinic: "",
  notes: "",
});

const localizer = momentLocalizer(moment);

/**
 * The PetAppointmentsPage component renders the appointments page for pet owners,
 * allowing them to view, add, and manage their pet's appointments.
 *
 * @returns The rendered PetAppointmentsPage component.
 */
export const PetAppointmentsPage = () => {
  const { petId } = useParams<{ petId: string }>();
  const { data: appointments, isPending } = useAppointments(petId!);

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentView, setCurrentView] = useState<View>(Views.MONTH);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [formState, setFormState] = useState<AppointmentFormState>(() =>
    getFormDefaults(new Date()),
  );

  const openNewAppointmentModal = (targetDate: Date = selectedDate) => {
    setFormState(getFormDefaults(targetDate));
    setIsFormOpen(true);
  };

  const calendarEvents = appointments?.data?.map((appointment) => {
    const start = new Date(appointment.dateTime);
    const time = start.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return {
      id: appointment._id,
      title: `${time} - ${appointment.title}`,
      start,
      end: start,
      allDay: true,
      resource: appointment,
    };
  });

  if (isPending) {
    return (
      <div className="flex w-full max-w-6xl flex-col gap-5 p-4 sm:p-6">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-6xl flex-col gap-5 p-4 sm:p-6">
      <Header
        title="Calendar"
        subtitle="Heres an overview of your upcoming events."
      />

      <div
        className="appointments-calendar h-[min(600px,calc(100vh-220px))] min-h-[480px] w-full min-w-0 overflow-hidden bg-white sm:h-[600px]"
        onMouseMove={(event) => {

          const row = (event.target as Element).closest(".rbc-month-row");
          const tile = Array.from(
            row?.querySelectorAll<HTMLElement>(".rbc-day-bg") ?? [],
          ).find((day) => {
            const bounds = day.getBoundingClientRect();
            return event.clientX >= bounds.left && event.clientX < bounds.right;
          });
          const dateClass = Array.from(tile?.classList ?? []).find((name) =>
            name.startsWith("appointment-date-"),
          );
          setHoveredDate(dateClass?.replace("appointment-date-", "") ?? null);
        }}
        onMouseLeave={() => setHoveredDate(null)}
      >
        <Calendar
          localizer={localizer}
          events={calendarEvents}
          date={selectedDate}
          view={currentView}
          dayPropGetter={(date) => ({
            className: `appointment-date-${toISODate(date)}${
              toISODate(date) === hoveredDate ? " appointment-day-hovered" : ""
            }`,
          })}
          onNavigate={(newDate) => setSelectedDate(newDate)}
          onView={(newView) => setCurrentView(newView)}
          selectable
          onSelectSlot={(slotInfo) => {
            openNewAppointmentModal(slotInfo.start);
          }}
          onSelectEvent={(event) => {
            const appointment = appointments?.data?.find(
              (item) => item._id === String(event.id),
            );
            const selected = appointment ?? (event.resource as Appointment);
            if (selected) setSelectedAppointment(selected);
          }}
          onDoubleClickEvent={(event) => {
            const appointment = appointments?.data?.find(
              (item) => item._id === String(event.id),
            );
            const selected = appointment ?? (event.resource as Appointment);
            if (selected) setSelectedAppointment(selected);
          }}
          eventPropGetter={() => ({ style: { cursor: "pointer" } })}
          startAccessor="start"
          endAccessor="end"
          components={{
            toolbar: CalendarToolbar,
          }}
        />
      </div>

      {isFormOpen && (
        <AppointmentModal
          isOpen={isFormOpen}
          formState={formState}
          onClose={() => setIsFormOpen(false)}
          toISODate={toISODate}
          parseTimeValue={parseTimeValue}
        />
      )}
      {selectedAppointment && (
        <AppointmentDetailsModal
          appointment={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
        />
      )}
    </div>
  );
};
