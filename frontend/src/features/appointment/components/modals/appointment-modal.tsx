import { useState } from "react";
import DatePicker from "react-datepicker";
import { IconArrowLeft, IconChevronDown } from "@tabler/icons-react";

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
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  if (!isOpen) return null;

  const handleDateChange = (date: Date | null) => {
    if (!date) return;

    onFormStateChange({
      ...formState,
      date: toISODate(date),
    });

    setIsDatePickerOpen(false);
  };

  const handleTimeChange = (date: Date | null) => {
    if (!date) return;

    const formatted = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    onFormStateChange({
      ...formState,
      time: formatted,
    });

    setIsTimePickerOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4">
      {/* Modal Container */}
      <div
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col gap-5 overflow-auto rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute left-0 top-0 rounded-lg p-1 text-zinc-600 transition-colors hover:text-zinc-900"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="text-lg font-semibold text-zinc-900 sm:text-2xl">
            Add Reminder
          </h3>

          <p className="mt-1 max-w-sm text-sm text-zinc-500 sm:text-base">
            Create a reminder for your pet&apos;s upcoming appointment.
          </p>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={onSubmit} className="flex flex-col">
          {/* Reminder Title */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Reminder Title <span className="text-red-400">*</span>
            </label>

            <input
              type="text"
              value={formState.title}
              onChange={(event) =>
                onFormStateChange({
                  ...formState,
                  title: event.target.value,
                })
              }
              placeholder="e.g. Vaccination checkup"
              className="w-full rounded-md border border-neutral-200 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
            />
          </div>

          {/* Date + Time */}
          <div className="mb-4 grid gap-4 md:grid-cols-2">
            {/* Date */}
            <div className="flex flex-col">
              <label className="mb-1 block text-sm font-semibold">
                Date <span className="text-red-400">*</span>
              </label>

              <DatePicker
                selected={
                  formState.date ? new Date(`${formState.date}T12:00:00`) : null
                }
                onChange={handleDateChange}
                open={isDatePickerOpen}
                onInputClick={() => setIsDatePickerOpen(true)}
                onClickOutside={() => setIsDatePickerOpen(false)}
                dateFormat="MMM d, yyyy"
                placeholderText="Select date"
                className="w-full rounded-md border border-neutral-200 bg-white px-4 py-2 text-zinc-900 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
                popperPlacement="bottom-start"
              />
            </div>

            {/* Time */}
            <div className="flex flex-col">
              <label className="mb-1 block text-sm font-semibold">
                Time <span className="text-red-400">*</span>
              </label>

              <DatePicker
                selected={
                  formState.time ? parseTimeValue(formState.time) : null
                }
                onChange={handleTimeChange}
                open={isTimePickerOpen}
                onInputClick={() => setIsTimePickerOpen(true)}
                onClickOutside={() => setIsTimePickerOpen(false)}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                timeCaption="Time"
                dateFormat="h:mm aa"
                placeholderText="Select time"
                className="w-full rounded-md border border-neutral-200 bg-white px-4 py-2 text-zinc-900 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
                popperPlacement="bottom-start"
              />
            </div>
          </div>

          {/* Clinic / Vet */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Clinic / Vet
            </label>

            <input
              type="text"
              value={formState.clinic}
              onChange={(event) =>
                onFormStateChange({
                  ...formState,
                  clinic: event.target.value,
                })
              }
              placeholder="e.g. Pawfect Care Veterinary Clinic"
              className="w-full rounded-md border border-neutral-200 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
            />
          </div>

          {/* Notes */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">Notes</label>

            <textarea
              value={formState.notes}
              onChange={(event) =>
                onFormStateChange({
                  ...formState,
                  notes: event.target.value,
                })
              }
              placeholder="e.g. Send reminder email 3 days before the appointment"
              rows={3}
              className="w-full resize-none rounded-md border border-neutral-200 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
            />
          </div>

          {/* Actions */}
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
              Save Reminder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
