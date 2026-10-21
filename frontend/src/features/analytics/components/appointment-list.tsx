import { IconArrowRight } from "@tabler/icons-react";
import { AppointmentCard } from "./appointment-card";
import type { Appointment } from "@/features/appointment/types/appointment.types";
import type { Pet } from "@/features/pet/types/pet.types";

interface AppointmentListProps {
  appointments: (Pick<Appointment, "_id" | "title" | "dateTime"> & {
    pet: Pick<Pet, "_id" | "name" | "photoUrl">;
  })[];
}

/**
 * Provides a list of upcoming appointments for display in the pet owner dashboard.
 * @param param0 The props for the AppointmentList component, including the list of appointments.
 * @returns The rendered AppointmentList component.
 */
export const AppointmentList = ({ appointments }: AppointmentListProps) => {
  return (
    <aside className="lg:col-span-1">
      <div className="h-full rounded-xl border-2 border-neutral-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold tracking-tight">
              Upcoming events
            </h2>
            <p className="text-sm opacity-70">See whats coming.</p>
          </div>

          <button
            type="button"
            aria-label="View all appointments"
            className="rounded p-1 transition-colors hover:bg-neutral-100"
          >
            <IconArrowRight className="h-5 w-5 opacity-70" />
          </button>
        </div>

        {appointments.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-md border border-dashed border-neutral-200 px-6 py-8 text-center">
            <img
              src="/empty-state-illustration.svg"
              alt=""
              aria-hidden="true"
              className="mb-4 h-24 w-24"
            />
            <p className="font-semibold text-zinc-900">No upcoming events</p>
            <p className="mt-1 max-w-56 text-sm text-zinc-500">
              Scheduled appointments and reminders will appear here.
            </p>
          </div>
        ) : (
          <div>
            {appointments.map((item) => (
              <AppointmentCard key={item._id} appointment={item} />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
