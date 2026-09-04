// CalendarToolbar.tsx
import type { ToolbarProps, View } from "react-big-calendar";
import {
  IconCalendarWeek,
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
        <button type="button" className="toolbar-icon-button">
          <IconCalendarWeek size={22} stroke={2.2} />
        </button>
        <span className="toolbar-label text-lg">{label}</span>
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
