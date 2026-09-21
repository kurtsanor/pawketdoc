import { useState, useRef, useEffect } from "react";
import {
  IconArrowLeft,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconStethoscope,
  IconVaccine,
  IconPill,
  IconNotes,
  IconPaperclip,
  IconFlask,
  IconBandage,
  IconEye,
} from "@tabler/icons-react";
import type { Record, RecordType } from "../../types/record.types";
import { recordSchema, type RecordSchema } from "../../schemas/record.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateRecord } from "../../hooks/useCreateRecord";
import { useUpdateRecord } from "../../hooks/useUpdateRecord";
import { useParams, useRevalidator } from "react-router-dom";
import { useAddAttachment } from "../../hooks/useAddAttachment";
import { Button } from "@/shared/components/button";

interface RecordFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  record?: Record;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const getDaysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

const getFirstDayOfMonth = (year: number, month: number) =>
  new Date(year, month, 1).getDay();

const formatDisplayDate = (date: Date) =>
  date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const recordTypeOptions: {
  value: RecordType;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "Vaccination",
    label: "Vaccination",
    icon: <IconVaccine size={16} />,
  },
  {
    value: "Medical Examination",
    label: "Medical Examination",
    icon: <IconStethoscope size={16} />,
  },
  {
    value: "Treatment",
    label: "Treatment",
    icon: <IconBandage size={16} />,
  },
  {
    value: "Medication",
    label: "Medication",
    icon: <IconPill size={16} />,
  },
  {
    value: "Laboratory Test",
    label: "Laboratory Test",
    icon: <IconFlask size={16} />,
  },
  {
    value: "Procedure",
    label: "Procedure",
    icon: <IconNotes size={16} />,
  },
  {
    value: "Observation",
    label: "Observation",
    icon: <IconEye size={16} />,
  },
];

interface DatePickerProps {
  label: string;
  required?: boolean;
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  placeholder?: string;
  error?: string;
}

const DatePicker = ({
  label,
  required = false,
  selectedDate,
  onSelectDate,
  placeholder = "Select date",
  error,
}: DatePickerProps) => {
  const [showCalendar, setShowCalendar] = useState(false);

  const [calendarMonth, setCalendarMonth] = useState(
    (selectedDate || new Date()).getMonth(),
  );

  const [calendarYear, setCalendarYear] = useState(
    (selectedDate || new Date()).getFullYear(),
  );

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);

      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showCalendar]);

  const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
  const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);

  const goPrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((year) => year - 1);
    } else {
      setCalendarMonth((month) => month - 1);
    }
  };

  const goNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((year) => year + 1);
    } else {
      setCalendarMonth((month) => month + 1);
    }
  };

  const renderCalendarDays = () => {
    const blanks = Array.from({ length: firstDay }, (_, index) => (
      <div key={`blank-${index}`} className="h-9 w-9" />
    ));

    const today = new Date();

    const days = Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;

      const isToday =
        day === today.getDate() &&
        calendarMonth === today.getMonth() &&
        calendarYear === today.getFullYear();

      const isSelected =
        selectedDate &&
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === calendarMonth &&
        selectedDate.getFullYear() === calendarYear;

      return (
        <button
          key={day}
          type="button"
          onClick={() => {
            onSelectDate(new Date(calendarYear, calendarMonth, day));
            setShowCalendar(false);
          }}
          className={`relative h-9 w-9 rounded-md text-xs font-medium transition-colors ${
            isSelected
              ? "bg-accent text-white"
              : isToday
                ? "bg-accent/10 text-accent ring-1 ring-inset ring-accent/20"
                : "text-zinc-700 hover:bg-zinc-100"
          }`}
        >
          {day}
        </button>
      );
    });

    return [...blanks, ...days];
  };

  return (
    <div className="relative" ref={containerRef}>
      <label className="mb-1 block text-sm font-semibold">
        {label} {required && <span className="text-red-400">*</span>}
      </label>

      <button
        type="button"
        onClick={() => setShowCalendar((state) => !state)}
        className="flex w-full items-center justify-between rounded-md border border-neutral-300 bg-white px-4 py-2 text-left hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
      >
        <span className={selectedDate ? "text-zinc-900" : "text-zinc-400"}>
          {selectedDate ? formatDisplayDate(selectedDate) : placeholder}
        </span>

        <IconChevronDown size={16} className="text-zinc-400" />
      </button>

      {showCalendar && (
        <div className="absolute z-20 mt-2 w-72 overflow-hidden rounded-md border border-neutral-300 bg-white p-3 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              onClick={goPrevMonth}
              className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
            >
              <IconChevronLeft size={18} />
            </button>

            <div className="text-sm font-semibold text-zinc-800">
              {MONTHS[calendarMonth]} {calendarYear}
            </div>

            <button
              type="button"
              onClick={goNextMonth}
              className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
            >
              <IconChevronRight size={18} />
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 gap-1">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div
                key={day}
                className="flex h-9 w-9 items-center justify-center text-xs font-medium text-zinc-400"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">{renderCalendarDays()}</div>
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-error">{error}</p>}
    </div>
  );
};

/**
 * Modal component for adding a new health record for a pet. It provides a form with various fields based on the selected record type, such as Vaccination, Medical Examination, Treatment, Medication, Laboratory Test, Procedure, and Observation. The form also includes a date picker for selecting the record date and an optional file attachment input.
 * @param param0 the props for the RecordFormModal component, including isOpen (boolean) to control the visibility of the modal and onClose (function) to handle closing the modal.
 * @returns the RecordFormModal component, which renders the modal with the form for adding a new health record.
 */
export const RecordFormModal = ({
  isOpen,
  onClose,
  record,
}: RecordFormModalProps) => {
  const { petId } = useParams();
  const { mutateAsync: createRecord } = useCreateRecord();
  const { mutateAsync: updateRecord } = useUpdateRecord();
  const { mutateAsync: addAttachment } = useAddAttachment();
  const { revalidate } = useRevalidator();
  const isEditMode = Boolean(record);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecordSchema>({
    resolver: zodResolver(recordSchema),
    defaultValues: {
      title: "",
      recordDate: new Date(),
      notes: "",
      type: undefined,
    },
  });

  useEffect(() => {
    if (isOpen && record) {
      reset({
        ...record,
        recordDate: new Date(record.recordDate),
        nextDueDate: record.nextDueDate
          ? new Date(record.nextDueDate)
          : undefined,
      } as RecordSchema);
    }
  }, [isOpen, record, reset]);

  const recordType = watch("type");

  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  const [attachment, setAttachment] = useState<File | null>(null);

  const typeDropdownRef = useRef<HTMLDivElement>(null);
  const typeButtonRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setShowTypeDropdown(false);
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (
        typeDropdownRef.current &&
        !typeDropdownRef.current.contains(e.target as Node) &&
        typeButtonRef.current &&
        !typeButtonRef.current.contains(e.target as Node)
      ) {
        setShowTypeDropdown(false);
      }
    };

    if (showTypeDropdown) {
      document.addEventListener("mousedown", handleClickOutside);

      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, showTypeDropdown]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setAttachment(file);
    }
  };

  const selectedTypeOption = recordType
    ? recordTypeOptions.find((option) => option.value === recordType)
    : undefined;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        className="relative z-10 flex w-full max-w-xl max-h-[90vh] flex-col gap-5 overflow-x-hidden overflow-auto rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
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
            {isEditMode ? "Edit Health Record" : "Add Health Record"}
          </h3>

          <p className="mt-1 max-w-sm text-sm text-zinc-500 sm:text-base">
            {isEditMode
              ? "Update the details below for this health record."
              : "Enter the details below to add a new health record for your pet."}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(async (data) => {
            if (isEditMode && record) {
              const payload = Object.fromEntries(
                Object.entries(data).filter(([key]) => key !== "type"),
              );
              await updateRecord({ recordId: record._id, payload });
              await revalidate();
            } else {
              const response = await createRecord({
                ...data,
                petId: petId!,
              });

              if (response && attachment) {
                const formData = new FormData();
                formData.append("files", attachment);
                await addAttachment({
                  recordId: response.data?._id as string,
                  files: formData,
                });
              }
            }
            onClose();
          })}
          className="flex flex-col"
        >
          {/* Record Type */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Record Type <span className="text-red-400">*</span>
            </label>

            {isEditMode ? (
              <div className="rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2 text-zinc-700">
                {record?.type}
              </div>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  ref={typeButtonRef}
                  onClick={() => setShowTypeDropdown((state) => !state)}
                  className="flex w-full items-center justify-between rounded-md border border-neutral-300 bg-white px-4 py-2 text-left hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                >
                  {selectedTypeOption ? (
                    <span className="flex items-center gap-2 text-zinc-900">
                      {selectedTypeOption.icon}
                      {selectedTypeOption.label}
                    </span>
                  ) : (
                    <span className="text-zinc-400">Select record type</span>
                  )}

                  <IconChevronDown size={16} className="text-zinc-400" />
                </button>

                {showTypeDropdown && (
                  <div
                    ref={typeDropdownRef}
                    className="absolute z-20 mt-2 w-full overflow-hidden rounded-md border border-neutral-300 bg-white p-2 shadow-lg"
                  >
                    {recordTypeOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setValue("type", option.value, {
                            shouldValidate: true,
                            shouldDirty: true,
                            shouldTouch: true,
                          });

                          setShowTypeDropdown(false);
                        }}
                        className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                          recordType === option.value
                            ? "bg-accent/10 text-accent"
                            : "text-zinc-700 hover:bg-zinc-50"
                        }`}
                      >
                        {option.icon}
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!isEditMode && errors.type && (
              <p className="mt-1 text-sm text-red-error">
                {errors.type.message}
              </p>
            )}
          </div>

          {/* Title */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Title <span className="text-red-400">*</span>
            </label>

            <input
              type="text"
              {...register("title")}
              placeholder="e.g. Annual Checkup Note, Routine Follow-up"
              className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              disabled={isSubmitting}
            />

            {errors.title && (
              <p className="mt-1 text-sm text-red-error">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Record Date */}
          <div className="mb-4">
            <DatePicker
              label="Record Date"
              required
              selectedDate={watch("recordDate") || null}
              onSelectDate={(value) =>
                setValue("recordDate", value, {
                  shouldValidate: true,
                  shouldDirty: true,
                  shouldTouch: true,
                })
              }
              placeholder="Select record date"
              error={errors.recordDate?.message}
            />
          </div>

          {/* Vaccination */}
          {recordType === "Vaccination" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Vaccine Name <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  {...register("vaccineName")}
                  placeholder="e.g. Rabies, DHPP"
                  className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"vaccineName" in errors && errors.vaccineName && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.vaccineName.message}
                  </p>
                )}
              </div>

              <div className="mb-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Manufacturer <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    {...register("manufacturer")}
                    placeholder="e.g. Zoetis"
                    className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                    disabled={isSubmitting}
                  />

                  {"manufacturer" in errors && errors.manufacturer && (
                    <p className="mt-1 text-sm text-red-error">
                      {errors.manufacturer.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Batch Number <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    {...register("batchNumber")}
                    placeholder="e.g. A123456"
                    className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                    disabled={isSubmitting}
                  />

                  {"batchNumber" in errors && errors.batchNumber && (
                    <p className="mt-1 text-sm text-red-error">
                      {errors.batchNumber.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <DatePicker
                  label="Next Due Date"
                  selectedDate={watch("nextDueDate") || null}
                  onSelectDate={(value) =>
                    setValue("nextDueDate", value, {
                      shouldValidate: true,
                      shouldDirty: true,
                      shouldTouch: true,
                    })
                  }
                  placeholder="Select next due date"
                  error={
                    "nextDueDate" in errors
                      ? errors.nextDueDate?.message
                      : undefined
                  }
                />
              </div>
            </>
          )}

          {/* Medical Examination */}
          {recordType === "Medical Examination" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Findings <span className="text-red-400">*</span>
                </label>

                <textarea
                  rows={2}
                  {...register("findings")}
                  placeholder="Clinical examination findings..."
                  className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"findings" in errors && errors.findings && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.findings.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Diagnosis <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  {...register("diagnosis")}
                  placeholder="e.g. Upper Respiratory Infection"
                  className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"diagnosis" in errors && errors.diagnosis && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.diagnosis.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Treatment */}
          {recordType === "Treatment" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Treatment Name <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  {...register("treatmentName")}
                  placeholder="e.g. Fluid Therapy"
                  className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"treatmentName" in errors && errors.treatmentName && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.treatmentName.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Description <span className="text-red-400">*</span>
                </label>

                <textarea
                  rows={3}
                  {...register("description")}
                  placeholder="Describe the treatment protocol..."
                  className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"description" in errors && errors.description && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Medication */}
          {recordType === "Medication" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Medication Name <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  {...register("medicationName")}
                  placeholder="e.g. Amoxicillin"
                  className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"medicationName" in errors && errors.medicationName && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.medicationName.message}
                  </p>
                )}
              </div>

              <div className="mb-4 grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Dosage <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    {...register("dosage")}
                    placeholder="e.g. 50mg"
                    className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                    disabled={isSubmitting}
                  />

                  {"dosage" in errors && errors.dosage && (
                    <p className="mt-1 text-sm text-red-error">
                      {errors.dosage.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Frequency <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    {...register("frequency")}
                    placeholder="e.g. Twice daily"
                    className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                    disabled={isSubmitting}
                  />

                  {"frequency" in errors && errors.frequency && (
                    <p className="mt-1 text-sm text-red-error">
                      {errors.frequency.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Duration <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    {...register("duration")}
                    placeholder="e.g. 7 days"
                    className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                    disabled={isSubmitting}
                  />

                  {"duration" in errors && errors.duration && (
                    <p className="mt-1 text-sm text-red-error">
                      {errors.duration.message}
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Laboratory Test */}
          {recordType === "Laboratory Test" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Test Name <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  {...register("testName")}
                  placeholder="e.g. Complete Blood Count (CBC)"
                  className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"testName" in errors && errors.testName && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.testName.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Results <span className="text-red-400">*</span>
                </label>

                <textarea
                  rows={3}
                  {...register("results")}
                  placeholder="Summary of lab test results..."
                  className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"results" in errors && errors.results && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.results.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Procedure */}
          {recordType === "Procedure" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Procedure Name <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  {...register("procedureName")}
                  placeholder="e.g. Spay/Neuter, Dental Cleaning"
                  className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"procedureName" in errors && errors.procedureName && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.procedureName.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Procedure Type <span className="text-red-400">*</span>
                </label>

                <select
                  {...register("procedureType")}
                  className="w-full rounded-md border border-neutral-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                >
                  <option value="">Select type</option>
                  <option value="Surgical">Surgical</option>
                  <option value="Dental">Dental</option>
                  <option value="Diagnostic">Diagnostic</option>
                  <option value="Therapeutic">Therapeutic</option>
                  <option value="Other">Other</option>
                </select>

                {"procedureType" in errors && errors.procedureType && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.procedureType.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Description <span className="text-red-400">*</span>
                </label>

                <textarea
                  rows={3}
                  {...register("description")}
                  placeholder="Details regarding the procedure executed..."
                  className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"description" in errors && errors.description && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Observation */}
          {recordType === "Observation" && (
            <>
              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Category <span className="text-red-400">*</span>
                </label>

                <select
                  {...register("category")}
                  className="w-full rounded-md border border-neutral-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                >
                  <option value="">Select category</option>
                  <option value="Behavior">Behavior</option>
                  <option value="Appetite">Appetite</option>
                  <option value="Activity">Activity</option>
                  <option value="Appearance">Appearance</option>
                  <option value="Symptom">Symptom</option>
                  <option value="Other">Other</option>
                </select>

                {"category" in errors && errors.category && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-semibold">
                  Symptoms <span className="text-red-400">*</span>
                </label>

                <textarea
                  rows={3}
                  {...register("symptoms")}
                  placeholder="Observed symptoms or behavioral signs..."
                  className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  disabled={isSubmitting}
                />

                {"symptoms" in errors && errors.symptoms && (
                  <p className="mt-1 text-sm text-red-error">
                    {errors.symptoms.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Notes */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Notes <span className="text-red-400">*</span>
            </label>

            <textarea
              rows={3}
              {...register("notes")}
              placeholder="Add general details or clinical notes"
              className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              disabled={isSubmitting}
            />

            {"notes" in errors && errors.notes && (
              <p className="mt-1 text-sm text-red-error">
                {errors.notes.message}
              </p>
            )}
          </div>

          {/* Attachment */}
          {!isEditMode && (
            <div className="mb-4">
              <label className="mb-1 block text-sm font-semibold">
                Attachment{" "}
                <span className="font-normal text-zinc-400">(optional)</span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="hidden"
                onChange={handleFileChange}
              />

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <IconPaperclip size={16} />
                  {attachment ? "Change file" : "Upload file"}
                </button>

                {attachment && (
                  <span
                    className="max-w-56 truncate text-sm text-zinc-500"
                    title={attachment.name}
                  >
                    {attachment.name}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <Button disabled={isSubmitting} type="submit">
              {isEditMode ? "Save Changes" : "Add Record"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
