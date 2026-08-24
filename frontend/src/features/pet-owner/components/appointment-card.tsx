import { IconCalendar, IconClockHeart } from "@tabler/icons-react";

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
    <div
      key={`${appointment.pet}-${idx}`}
      className={`rounded-md border bg-white p-3 hover:shadow-sm ${
        appointment.urgent ? "border-yellow-500" : "border-neutral-200"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold text-neutral-900">
          {appointment.pet}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full border bg-white px-2 py-0.5 text-xs font-medium ${
            appointment.urgent
              ? "border-yellow-500 text-yellow-600"
              : "border-neutral-200 text-neutral-600"
          }`}
        >
          <IconClockHeart className="h-3 w-3" />
          {appointment.due}
        </span>
      </div>

      <p className="text-sm font-medium text-neutral-800">{appointment.type}</p>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500">
        <IconCalendar className="h-3.5 w-3.5 opacity-70" />
        <span>
          {appointment.date} • {appointment.time}
        </span>
      </div>
    </div>
  );
};
