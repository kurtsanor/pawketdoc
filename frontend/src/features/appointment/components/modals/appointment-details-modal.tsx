import {
  IconArrowLeft,
  IconCalendar,
  IconMail,
  IconMapPin,
  IconNotes,
} from "@tabler/icons-react";
import type { Appointment } from "../../types/appointment.types";
import { formatDate } from "@/utils/dateFormatter";

interface AppointmentDetailsModalProps {
  appointment: Appointment;
  onClose: () => void;
}

export const AppointmentDetailsModal = ({
  appointment,
  onClose,
}: AppointmentDetailsModalProps) => {
  const appointmentDate = new Date(appointment.dateTime);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-details-title"
        className="relative flex w-full max-w-lg flex-col gap-5 rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute left-0 top-0 rounded-lg p-1 text-zinc-600 transition-colors hover:bg-neutral-100 hover:text-zinc-900"
            aria-label="Close appointment details"
          >
            <IconArrowLeft size={20} />
          </button>
          <h2
            id="appointment-details-title"
            className="max-w-[calc(100%-3rem)] break-words text-lg font-semibold text-zinc-900 sm:text-2xl"
          >
            {appointment.title}
          </h2>
          <p className="mt-1 text-xs text-zinc-500 sm:text-sm">Event details</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-md bg-accent text-white">
            <span className="text-[0.65rem] font-semibold uppercase sm:text-xs">
              {appointmentDate.toLocaleDateString([], { month: "short" })}
            </span>
            <span className="text-lg font-bold leading-none sm:text-xl">
              {appointmentDate.getDate()}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              {/* <IconCalendar className="text-accent" size={16} /> */}
              <p className="text-sm font-semibold text-zinc-900 sm:text-base">
                {formatDate(appointment.dateTime)}
              </p>
            </div>
            <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
              {appointmentDate.toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-1 text-lg font-semibold tracking-tight sm:text-xl">
            Additional details
          </h3>
          <div className="rounded-md border-2 border-zinc-200 bg-white p-4">
            <div className="grid gap-4">
              <div className="flex items-start gap-3">
                <IconMapPin className="mt-0.5 shrink-0 text-accent" size={18} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-900 sm:text-sm">
                    Clinic
                  </p>
                  <p className="break-words text-xs text-zinc-600 sm:text-sm">
                    {appointment.clinic || "No clinic specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <IconNotes className="mt-0.5 shrink-0 text-accent" size={18} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-900 sm:text-sm">
                    Notes
                  </p>
                  <p className="whitespace-pre-wrap break-words text-xs text-zinc-600 sm:text-sm">
                    {appointment.notes || "No notes available."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-start gap-2.5 rounded-md bg-neutral-100 px-3 py-2.5 text-xs text-zinc-600 sm:text-sm">
            <IconMail className="mt-0.5 shrink-0 text-zinc-500" size={17} />
            <p>
              You&apos;ll receive an email reminder one day before this event.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
