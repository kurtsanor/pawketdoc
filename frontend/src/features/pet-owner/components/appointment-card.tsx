import { formatMonthDay, formatYear } from "@/utils/dateFormatter";
import { IconCalendar, IconClock, IconClockHeart } from "@tabler/icons-react";

interface AppointmentCardProps {
  appointment: {
    pet: string;
    type: string;
    date: string;
    time: string;
    urgent: boolean;
    due: string;
  };
  idx: number;
}

/**
 * This component represents a card displaying information about an appointment.
 * @param param0 The props for the AppointmentCard component, including the appointment details and its index.
 * @returns The rendered AppointmentCard component.
 */
export const AppointmentCard = ({ appointment, idx }: AppointmentCardProps) => {
  return (
    <div key={`${appointment.pet}-${idx}`} className="flex min-h-16 bg-white">
      {/* Left — Date */}
      <div className="flex w-20 shrink-0 flex-col items-end bg-neutral-100 px-3 py-3">
        <span className="text-right font-medium leading-tight">
          {formatMonthDay(appointment.date)}
        </span>

        <span className="text-sm text-zinc-500">
          {formatYear(appointment.date)}
        </span>
      </div>

      {/* Right — Appointment */}
      <div className="flex flex-col justify-between gap-1 px-3 py-2 flex-1">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-semibold text-neutral-900">
              {appointment.pet}
            </span>

            <span className="text-sm text-zinc-500">{appointment.type}</span>
          </div>

          {/* Due */}
          <span
            className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
              appointment.urgent ? "text-yellow-600" : "text-neutral-500"
            }`}
          >
            <IconClockHeart className="h-3 w-3" />
            {appointment.due}
          </span>
        </div>

        {/* Time */}
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-zinc-600">
          <IconClock size={16} />
          {appointment.time}
        </span>
      </div>
    </div>
  );
};
