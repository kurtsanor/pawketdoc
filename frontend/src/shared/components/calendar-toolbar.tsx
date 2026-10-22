// CalendarToolbar.tsx
import type { ToolbarProps, View } from "react-big-calendar";
import {
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";

type CalendarToolbarProps = ToolbarProps<any, object>;

/**
 * The CalendarToolbar component renders a custom toolbar for the calendar, including navigation buttons and a view selection dropdown.
 * @param param0 the props for the CalendarToolbar component, including label, onNavigate, onView, view, and views.
 * @returns the rendered CalendarToolbar component.
 */
export default function CalendarToolbar({
  label,
  date,
  onNavigate,
  onView,
  view,
  views,
}: CalendarToolbarProps) {
  const availableViews = Array.isArray(views)
    ? views
    : Object.keys(views).filter((key) => views[key as View]);

  return (
    <div className="custom-toolbar">
      {/* Left side: Today and arrows */}
      <div className="toolbar-left">
        <button
          type="button"
          className="toolbar-button today-button"
          onClick={() => onNavigate("TODAY")}
        >
          Today
        </button>

        <div className="toolbar-arrows">
          <button
            type="button"
            className="toolbar-icon-button"
            onClick={() => onNavigate("PREV")}
            aria-label="Previous"
            title="Previous"
          >
            <IconChevronLeft size={22} stroke={2.2} />
          </button>

          <button
            type="button"
            className="toolbar-icon-button"
            onClick={() => onNavigate("NEXT")}
            aria-label="Next"
            title="Next"
          >
            <IconChevronRight size={22} stroke={2.2} />
          </button>
        </div>
        <label className="calendar-date-control" title="Choose a specific date">
          <span className="toolbar-label text-lg">{label}</span>
          <input
            type="date"
            aria-label="Go to specific date"
            value={`${date.getFullYear()}-${`${date.getMonth() + 1}`.padStart(2, "0")}-${`${date.getDate()}`.padStart(2, "0")}`}
            onChange={(event) => {
              if (!event.target.value) return;
              const [year, month, day] = event.target.value.split("-").map(Number);
              onNavigate("DATE", new Date(year, month - 1, day));
            }}
            className="calendar-date-input"
          />
        </label>
      </div>

      {/* Right side: View dropdown */}
      <div className="toolbar-right">
        <label htmlFor="calendar-view" className="sr-only">
          Calendar view
        </label>

        <select
          id="calendar-view"
          className="calendar-view-select"
          value={view}
          onChange={(event) => onView(event.target.value as View)}
        >
          {availableViews.map((calendarView) => (
            <option key={calendarView} value={calendarView}>
              {calendarView.charAt(0).toUpperCase() + calendarView.slice(1)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
