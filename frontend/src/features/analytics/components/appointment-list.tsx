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
      <div className="h-full rounded-md border-neutral-200 bg-white">
        <div className="mb-2 flex items-center justify-between">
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

        {/* Clean Outline Cards List */}
        <div className="">
          {appointments.map((item) => (
            <AppointmentCard key={item._id} appointment={item} />
          ))}
        </div>
      </div>
    </aside>
  );
};
