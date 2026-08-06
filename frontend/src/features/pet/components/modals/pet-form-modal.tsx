import { useState, useRef, useEffect } from "react";
import {
  IconX,
  IconPaw,
  IconUpload,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-xl rounded-md bg-white shadow-xl max-h-[90vh] overflow-auto animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">Add New Pet</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-5">
          {/* Photo Upload */}
          <div className="flex flex-col items-center gap-3">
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
          <div>
            <label className="mb-1 block text-sm font-bold">
              Pet Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Mikado"
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          {/* Species */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Species <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["dog", "cat"] as Species[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpecies(s)}
                  className={`rounded-md border px-4 py-2 font-medium capitalize transition-colors ${
                    species === s
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-neutral-300 text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  {s === "dog" ? "🐶" : "🐱"}{" "}
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Breed */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Breed <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. British Shorthair"
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Date of Birth (Mantine-style dropdown calendar) */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Date of Birth <span className="text-red-400">*</span>
            </label>

            <div className="relative">
              <button
                type="button"
                ref={inputRef}
                onClick={() => setShowCalendar((s) => !s)}
                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-left outline-none transition hover:bg-zinc-50 focus:border-accent focus:ring-1 focus:ring-accent"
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
          </div>

          {/* Gender */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Sex <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["male", "female"] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`rounded-md border px-4 py-2 font-medium capitalize transition-colors ${
                    gender === g
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-neutral-300 text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Neutered / Spayed */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Neutered / Spayed
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => setIsNeutered(val)}
                  className={`rounded-md border px-4 py-2 font-medium transition-colors ${
                    isNeutered === val
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-neutral-300 text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  {val ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </div>

          {/* Biography */}
          <div>
            <label className="mb-1 block text-sm font-bold">Biography</label>
            <textarea
              rows={3}
              placeholder="A short description about your pet..."
              className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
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
              Add Pet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
