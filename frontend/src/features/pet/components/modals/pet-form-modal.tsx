import { useState, useRef, useEffect } from "react";
import {
  IconUpload,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconArrowLeft,
} from "@tabler/icons-react";

interface PetFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Species = "dog" | "cat" | "";
type Gender = "male" | "female" | "";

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

export const PetFormModal = ({ isOpen, onClose }: PetFormModalProps) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [species, setSpecies] = useState<Species>("");
  const [gender, setGender] = useState<Gender>("");
  const [isNeutered, setIsNeutered] = useState<boolean | null>(null);

  const [dob, setDob] = useState<Date | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());

  const fileInputRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setShowCalendar(false);
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, showCalendar]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhoto(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // handle submit
    onClose();
  };

  const handleSelectDate = (day: number) => {
    const newDate = new Date(calendarYear, calendarMonth, day);
    setDob(newDate);
    setShowCalendar(false);
  };

  const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
  const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);

  const renderCalendarDays = () => {
    const blanks = Array.from({ length: firstDay }, (_, i) => (
      <div key={`blank-${i}`} className="h-9 w-9" />
    ));

    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const isToday =
        day === new Date().getDate() &&
        calendarMonth === new Date().getMonth() &&
        calendarYear === new Date().getFullYear();

      const isSelected =
        dob &&
        dob.getDate() === day &&
        dob.getMonth() === calendarMonth &&
        dob.getFullYear() === calendarYear;

      return (
        <button
          key={day}
          type="button"
          onClick={() => handleSelectDate(day)}
          className={`relative h-9 w-9 rounded-md text-xs font-medium transition-colors
            ${
              isSelected
                ? "bg-accent text-white"
                : isToday
                  ? "bg-accent/10 text-accent ring-1 ring-inset ring-accent/20"
                  : "text-zinc-700 hover:bg-zinc-100"
            }
          `}
        >
          {day}
        </button>
      );
    });

    return [...blanks, ...days];
  };

  const goPrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarMonth((m) => m + 1);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-auto"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        className="relative z-10 w-full max-w-xl rounded-md bg-white p-4 shadow-2xl max-h-[90vh] overflow-auto animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex flex-col items-center text-center pt-1">
          <button
            type="button"
            onClick={onClose}
            className="absolute left-0 top-0 text-zinc-600 hover:text-zinc-900 rounded-lg p-1 transition-colors"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="font-semibold text-zinc-900 text-lg sm:text-2xl">
            Add New Pet
          </h3>
          <p className="text-sm sm:text-base text-zinc-500 max-w-sm mt-1">
            Enter your pet's details below to create their new record.
          </p>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="flex flex-col">
          {/* Photo Upload */}
          <div className="mb-4 flex flex-col items-center gap-3">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="flex h-30 w-30 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-neutral-300 bg-zinc-50 transition-colors hover:border-accent"
            >
              {photo ? (
                <img
                  src={photo}
                  alt="Pet"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1 text-zinc-400">
                  <IconUpload size={20} />
                  <span className="text-xs">Photo</span>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
            <p className="text-sm text-zinc-400">
              Click to upload a photo (optional)
            </p>
          </div>

          {/* Name */}
          <label className="mb-1 block text-sm font-semibold">
            Pet Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Mikado"
            className="w-full border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 mb-4"
          />

          {/* Species */}
          <label className="mb-1 block text-sm font-semibold">
            Species <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {(["dog", "cat"] as Species[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpecies(s)}
                className={`flex items-center justify-between rounded-md border px-4 py-2 font-medium capitalize transition-all focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 ${
                  species === s
                    ? "border-accent bg-accent/[0.03] text-zinc-900 font-semibold"
                    : "border-neutral-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300"
                }`}
              >
                <span>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
                    species === s
                      ? "bg-accent scale-100"
                      : "bg-transparent scale-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Breed */}
          <label className="mb-1 block text-sm font-semibold">
            Breed <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. British Shorthair"
            className="w-full border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 mb-4"
          />

          {/* Date of Birth */}
          <label className="mb-1 block text-sm font-semibold">
            Date of Birth <span className="text-red-400">*</span>
          </label>
          <div className="relative mb-4">
            <button
              type="button"
              ref={inputRef}
              onClick={() => setShowCalendar((s) => !s)}
              className="flex w-full items-center justify-between border border-neutral-200 rounded-md py-2 px-4 bg-white text-left focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 hover:bg-zinc-50"
            >
              <span className={dob ? "text-zinc-900" : "text-zinc-400"}>
                {dob ? formatDisplayDate(dob) : "Select date"}
              </span>
              <IconChevronDown size={16} className="text-zinc-400" />
            </button>

            {showCalendar && (
              <div
                ref={calendarRef}
                className="absolute z-20 mt-2 w-72 overflow-hidden rounded-md border border-neutral-200 bg-white p-3 shadow-lg"
              >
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
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div
                      key={d}
                      className="flex h-9 w-9 items-center justify-center text-xs font-medium text-zinc-400"
                    >
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {renderCalendarDays()}
                </div>
              </div>
            )}
          </div>

          {/* Gender */}
          <label className="mb-1 block text-sm font-semibold">
            Sex <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {(["male", "female"] as Gender[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`flex items-center justify-between rounded-md border px-4 py-2 font-medium capitalize transition-all focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 ${
                  gender === g
                    ? "border-accent bg-accent/[0.03] text-zinc-900 font-semibold"
                    : "border-neutral-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300"
                }`}
              >
                <span>{g.charAt(0).toUpperCase() + g.slice(1)}</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
                    gender === g
                      ? "bg-accent scale-100"
                      : "bg-transparent scale-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Neutered / Spayed */}
          <label className="mb-1 block text-sm font-semibold">
            Neutered / Spayed
          </label>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[true, false].map((val) => (
              <button
                key={String(val)}
                type="button"
                onClick={() => setIsNeutered(val)}
                className={`flex items-center justify-between rounded-md border px-4 py-2 font-medium transition-all focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 ${
                  isNeutered === val
                    ? "border-accent bg-accent/[0.03] text-zinc-900 font-semibold"
                    : "border-neutral-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300"
                }`}
              >
                <span>{val ? "Yes" : "No"}</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
                    isNeutered === val
                      ? "bg-accent scale-100"
                      : "bg-transparent scale-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Biography */}
          <label className="mb-1 block text-sm font-semibold">Biography</label>
          <textarea
            rows={3}
            placeholder="A short description about your pet..."
            className="w-full resize-none border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 mb-4"
          />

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
              Add Pet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
