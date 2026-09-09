import { useState } from "react";
import DatePicker from "react-datepicker";
import { IconArrowLeft } from "@tabler/icons-react";
import { useCreateAppointment } from "../../hooks/useCreateAppointment";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import type {
  AppointmentRequest,
  CreateAppointmentDto,
} from "../../types/appointment.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { appointmentSchema } from "../../schemas/appointment.schema";
import { Button } from "@/shared/components/button";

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
  toISODate: (date: Date) => string;
  parseTimeValue: (time: string) => Date;
}

export const AppointmentModal = ({
  isOpen,
  formState,
  onClose,
  toISODate,
  parseTimeValue,
}: AppointmentModalProps) => {
  const { petId } = useParams<{ petId: string }>();
  const { mutateAsync: createAppointment, isPending } = useCreateAppointment();

  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AppointmentRequest>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      title: formState.title || undefined,
      date: formState.date || undefined,
      time: formState.time || undefined,
      clinic: formState.clinic || undefined,
      notes: formState.notes || undefined,
    },
  });

  const watchedDate = watch("date");
  const watchedTime = watch("time");

  const handleDateChange = (date: Date | null) => {
    if (!date) return;

    // onFormStateChange({
    //   ...formState,
    //   date: toISODate(date),
    // });

    setValue("date", toISODate(date));

    setIsDatePickerOpen(false);
  };

  const handleTimeChange = (date: Date | null) => {
    if (!date) return;

    const formatted = date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    // onFormStateChange({
    //   ...formState,
    //   time: formatted,
    // });

    setValue("time", formatted);

    setIsTimePickerOpen(false);
  };

  const executeSubmit = async (data: AppointmentRequest) => {
    console.log(errors);
    const payload = {
      ...data,
      petId: petId!,
    };
    await createAppointment(payload);
  };

  if (!isOpen) return null;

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
        <form onSubmit={handleSubmit(executeSubmit)} className="flex flex-col">
          {/* Reminder Title */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Reminder Title <span className="text-red-400">*</span>
            </label>

            <input
              type="text"
              {...register("title")}
              disabled={isPending}
              placeholder="e.g. Vaccination checkup"
              className="w-full rounded-md border border-neutral-200 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
            />

            {errors.title && (
              <p className="text-red-error text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Date + Time */}
          <div className="mb-4 grid gap-4 md:grid-cols-2">
            {/* Date */}
            <div className="flex flex-col">
              <label className="mb-1 block text-sm font-semibold">
                Date <span className="text-red-400">*</span>
              </label>

              <DatePicker
                disabled={isPending}
                selected={watchedDate ? new Date(watchedDate) : null}
                onChange={handleDateChange}
                open={isDatePickerOpen}
                onInputClick={() => setIsDatePickerOpen(true)}
                onClickOutside={() => setIsDatePickerOpen(false)}
                dateFormat="MMM d, yyyy"
                placeholderText="Select date"
                className="w-full rounded-md border border-neutral-200 bg-white px-4 py-2 text-zinc-900 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
                popperPlacement="bottom-start"
              />

              {errors.date && (
                <p className="text-red-error text-sm mt-1">
                  {errors.date.message}
                </p>
              )}
            </div>

            {/* Time */}
            <div className="flex flex-col">
              <label className="mb-1 block text-sm font-semibold">
                Time <span className="text-red-400">*</span>
              </label>

              <DatePicker
                disabled={isPending}
                selected={watchedTime ? parseTimeValue(watchedTime) : null}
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

              {errors.time && (
                <p className="text-red-error text-sm mt-1">
                  {errors.time.message}
                </p>
              )}
            </div>
          </div>

          {/* Clinic / Vet */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Clinic / Vet
            </label>

            <input
              type="text"
              disabled={isPending}
              {...register("clinic")}
              placeholder="e.g. Pawfect Care Veterinary Clinic"
              className="w-full rounded-md border border-neutral-200 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
            />

            {errors.clinic && (
              <p className="text-red-error text-sm mt-1">
                {errors.clinic.message}
              </p>
            )}
          </div>

          {/* Notes */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">Notes</label>

            <textarea
              disabled={isPending}
              {...register("notes")}
              placeholder="e.g. Send reminder email 3 days before the appointment"
              rows={3}
              className="w-full resize-none rounded-md border border-neutral-200 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3"
            />

            {errors.notes && (
              <p className="text-red-error text-sm mt-1">
                {errors.notes.message}
              </p>
            )}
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

            <Button type="submit" isLoading={isPending}>
              Save Reminder
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
