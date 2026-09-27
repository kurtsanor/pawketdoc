import { useEffect, useMemo, useRef, useState } from "react";
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";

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

interface DatePickerProps {
  label: string;
  required?: boolean;
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const DatePicker = ({
  label,
  required = false,
  selectedDate,
  onSelectDate,
  placeholder = "Select date",
  error,
  disabled = false,
}: DatePickerProps) => {
  const initialDate = selectedDate || new Date();
  const [showCalendar, setShowCalendar] = useState(false);
  const [showYearSelector, setShowYearSelector] = useState(false);
  const [showMonthSelector, setShowMonthSelector] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(initialDate.getMonth());
  const [calendarYear, setCalendarYear] = useState(initialDate.getFullYear());
  const containerRef = useRef<HTMLDivElement>(null);
  const yearListRef = useRef<HTMLDivElement>(null);
  const selectedYearRef = useRef<HTMLButtonElement>(null);

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from(
      { length: 106 },
      (_, index) => currentYear + 5 - index,
    );
  }, []);

  useEffect(() => {
    if (!showCalendar) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setShowCalendar(false);
        setShowYearSelector(false);
        setShowMonthSelector(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showCalendar]);

  useEffect(() => {
    if (!showYearSelector || !yearListRef.current || !selectedYearRef.current) {
      return;
    }

    const list = yearListRef.current;
    const selectedYear = selectedYearRef.current;
    list.scrollTop =
      selectedYear.offsetTop -
      list.clientHeight / 2 +
      selectedYear.clientHeight / 2;
  }, [showYearSelector]);

  const goPrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((year) => year - 1);
      return;
    }
    setCalendarMonth((month) => month - 1);
  };

  const goNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((year) => year + 1);
      return;
    }
    setCalendarMonth((month) => month + 1);
  };

  const daysInMonth = new Date(
    calendarYear,
    calendarMonth + 1,
    0,
  ).getDate();
  const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
  const today = new Date();

  return (
    <div className="relative" ref={containerRef}>
      <label className="mb-1 block text-sm font-semibold">
        {label} {required && <span className="text-red-400">*</span>}
      </label>

      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (!showCalendar && selectedDate) {
            setCalendarMonth(selectedDate.getMonth());
            setCalendarYear(selectedDate.getFullYear());
          }
          if (showCalendar) {
            setShowYearSelector(false);
            setShowMonthSelector(false);
          }
          setShowCalendar((visible) => !visible);
        }}
        className="flex w-full items-center justify-between rounded-md border border-neutral-300 bg-white px-4 py-2 text-left hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={selectedDate ? "text-zinc-900" : "text-zinc-400"}>
          {selectedDate
            ? selectedDate.toLocaleDateString("en-PH", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : placeholder}
        </span>
        <IconChevronDown size={16} className="text-zinc-400" />
      </button>

      {showCalendar && (
        <div className="absolute z-30 mt-2 w-72 overflow-hidden rounded-md border border-neutral-300 bg-white p-3 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <button type="button" onClick={goPrevMonth} className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-100">
              <IconChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                setShowYearSelector(true);
                setShowMonthSelector(false);
              }}
              className="rounded-md px-2 py-1 text-sm font-semibold text-zinc-800 hover:bg-zinc-100"
              aria-label="Choose year"
            >
              {MONTHS[calendarMonth]} {calendarYear}
            </button>
            <button type="button" onClick={goNextMonth} className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-100">
              <IconChevronRight size={18} />
            </button>
          </div>

          {showYearSelector ? (
            <div
              ref={yearListRef}
              className="grid max-h-56 grid-cols-1 gap-1 overflow-y-auto scroll-smooth px-1"
              aria-label="Choose year"
            >
              {years.map((year) => (
                <button
                  key={year}
                  ref={year === calendarYear ? selectedYearRef : null}
                  type="button"
                  onClick={() => {
                    setCalendarYear(year);
                    setShowYearSelector(false);
                    setShowMonthSelector(true);
                  }}
                  className={`h-9 rounded-md text-center text-xs font-medium transition-colors ${
                    year === calendarYear
                      ? "bg-accent text-white"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          ) : showMonthSelector ? (
            <div className="grid grid-cols-2 gap-3" aria-label="Choose month">
              {[MONTHS.slice(0, 6), MONTHS.slice(6)].map(
                (monthColumn, columnIndex) => (
                  <div key={columnIndex} className="grid gap-1">
                    {monthColumn.map((month, monthIndex) => {
                      const index = monthIndex + columnIndex * 6;
                      const isSelected = index === calendarMonth;

                      return (
                        <button
                          key={month}
                          type="button"
                          onClick={() => {
                            setCalendarMonth(index);
                            setShowMonthSelector(false);
                          }}
                          className={`h-9 rounded-md text-center text-xs font-medium transition-colors ${
                            isSelected
                              ? "bg-accent text-white"
                              : "text-zinc-700 hover:bg-zinc-100"
                          }`}
                        >
                          {month}
                        </button>
                      );
                    })}
                  </div>
                ),
              )}
            </div>
          ) : (
            <>
              <div className="mb-1 grid grid-cols-7 gap-1">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                  <div key={day} className="flex h-9 w-9 items-center justify-center text-xs font-medium text-zinc-400">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }, (_, index) => (
                  <div key={`blank-${index}`} className="h-9 w-9" />
                ))}
                {Array.from({ length: daysInMonth }, (_, index) => {
                  const day = index + 1;
                  const isToday = day === today.getDate() && calendarMonth === today.getMonth() && calendarYear === today.getFullYear();
                  const isSelected = selectedDate?.getDate() === day && selectedDate.getMonth() === calendarMonth && selectedDate.getFullYear() === calendarYear;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        onSelectDate(new Date(calendarYear, calendarMonth, day));
                        setShowCalendar(false);
                      }}
                      className={`h-9 w-9 rounded-md text-xs font-medium transition-colors ${isSelected ? "bg-accent text-white" : isToday ? "bg-accent/10 text-accent ring-1 ring-inset ring-accent/20" : "text-zinc-700 hover:bg-zinc-100"}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-error">{error}</p>}
    </div>
  );
};
