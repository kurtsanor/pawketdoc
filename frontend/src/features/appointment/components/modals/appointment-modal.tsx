import DatePicker from "react-datepicker";
import { IconX } from "@tabler/icons-react";

interface AppointmentFormState {
  title: string;
  date: string;
  time: string;
  clinic: string;
  notes: string;
}

interface AppointmentModalProps {
  isOpen: boolean;
  formState: AppointmentFormState;
  onClose: () => void;
  onFormStateChange: (state: AppointmentFormState) => void;
  onSubmit: (event: React.FormEvent) => void;
  formatDate: (dateStr: string) => string;
  toISODate: (date: Date) => string;
  parseTimeValue: (time: string) => Date;
}

export const AppointmentModal = ({
  isOpen,
  formState,
  onClose,
  onFormStateChange,
  onSubmit,
  formatDate,
  toISODate,
  parseTimeValue,
}: AppointmentModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-xl rounded-md bg-white shadow-xl max-h-[90vh] overflow-auto animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-bold">Add reminder</h2>
            <p className="text-sm text-zinc-500">
              {formatDate(formState.date)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
            aria-label="Close appointment form"
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={onSubmit} className="flex flex-col gap-5 px-6 py-5">
          <div className="grid gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Reminder title</span>
              <input
                value={formState.title}
                onChange={(event) =>
                  onFormStateChange({
                    ...formState,
                    title: event.target.value,
                  })
                }
                placeholder="Vaccination checkup"
                className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-zinc-800 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold">Date</span>
                <DatePicker
                  selected={
                    formState.date
                      ? new Date(`${formState.date}T12:00:00`)
                      : null
                  }
                  onChange={(date: Date | null) => {
                    if (date) {
                      onFormStateChange({
                        ...formState,
                        date: toISODate(date),
                      });
                    }
                  }}
                  dateFormat="MMM d, yyyy"
                  shouldCloseOnSelect
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-zinc-800 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                  popperPlacement="bottom-start"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold">Time</span>
                <DatePicker
                  selected={
                    formState.time ? parseTimeValue(formState.time) : null
                  }
                  onChange={(date: Date | null) => {
                    if (date) {
                      const formatted = date.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      });
                      onFormStateChange({
                        ...formState,
                        time: formatted,
                      });
                    }
                  }}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  timeCaption="Time"
                  dateFormat="h:mm aa"
                  shouldCloseOnSelect
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-zinc-800 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                  popperPlacement="bottom-start"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Clinic / vet</span>
              <input
                value={formState.clinic}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                  onFormStateChange({
                    ...formState,
                    clinic: event.target.value,
                  })
                }
                placeholder="Pawfect Care Veterinary Clinic"
                className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-zinc-800 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold">Notes</span>
              <textarea
                value={formState.notes}
                onChange={(event) =>
                  onFormStateChange({
                    ...formState,
                    notes: event.target.value,
                  })
                }
                placeholder="Send reminder email 3 days before the appointment"
                rows={3}
                className="resize-none rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-zinc-800 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Save reminder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
