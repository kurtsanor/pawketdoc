import type { Appointment } from "@/features/appointment/types/appointment.types";
import type { Pet } from "@/features/pet/types/pet.types";
import { formatMonthDay, formatYear } from "@/utils/dateFormatter";
import { IconClock, IconClockHeart } from "@tabler/icons-react";

interface AppointmentCardProps {
  appointment: Pick<Appointment, "_id" | "title" | "dateTime"> & {
    pet: Pick<Pet, "_id" | "name" | "photoUrl">;
  };
}

/**
 * This component represents a card displaying information about an appointment.
 * @param param0 The props for the AppointmentCard component, including the appointment details and its index.
 * @returns The rendered AppointmentCard component.
 */
export const AppointmentCard = ({ appointment }: AppointmentCardProps) => {
  const daysUntil = Math.max(
    0,
    Math.ceil(
      (new Date(appointment.dateTime).getTime() - Date.now()) /
        (1000 * 60 * 60 * 24),
    ),
  );
  const isUrgent = daysUntil <= 3;

  return (
    <div className="flex min-h-16 bg-white">
      {/* Left — Date */}
      <div className="flex w-20 shrink-0 flex-col items-end bg-neutral-100 px-3 py-3">
        <span className="text-right font-medium leading-tight">
          {formatMonthDay(appointment.dateTime)}
        </span>

        <span className="text-sm text-zinc-500">
          {formatYear(appointment.dateTime)}
        </span>
      </div>

      {/* Right — Appointment */}
      <div className="flex flex-col justify-between gap-1 px-3 py-2 flex-1">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-semibold text-neutral-900">
              {appointment.pet.name}
            </span>

            <span className="text-sm text-zinc-500">{appointment.title}</span>
          </div>

          {/* Due */}
          <span
            className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
              isUrgent ? "text-yellow-600" : "text-neutral-500"
            }`}
          >
            <IconClockHeart className="h-3 w-3" />
            in {daysUntil} day{daysUntil === 1 ? "" : "s"}
          </span>
        </div>

        {/* Time */}
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-zinc-600">
          <IconClock size={16} />
          {new Date(appointment.dateTime).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
};
