import { formatMonthDay, formatYear } from "@/utils/dateFormatter";
import {
  IconRosetteDiscountCheckFilled,
  IconUser,
  IconChevronsRight,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { userImages } from "@/shared/constants/user-images";
import type { Record } from "../types/record.types";

interface TimelineItemProps {
  record: Record;
}

/**
 * Renders a single health record timeline item.
 */
export const TimelineItem = ({ record }: TimelineItemProps) => {
  const isVerified = record.userId.isVerified;
  const userImage = userImages[Math.floor(Math.random() * userImages.length)];

  return (
    <div key={record._id} className="flex gap-0 group">
      {/* Left — Date */}
      <div className="flex w-19 shrink-0 flex-col items-end gap-1 bg-neutral-100 pr-2 pt-5.5 sm:w-24 sm:pr-4">
        <span className="text-right font-medium leading-tight">
          {formatMonthDay(record.recordDate)}
        </span>
        <span className="text-sm text-zinc-500">
          {formatYear(record.recordDate)}
        </span>
      </div>

      {/* Timeline column */}
      <div className="relative flex shrink-0 justify-center">
        {/* Continuous vertical line */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-neutral-200"
          aria-hidden="true"
        />

        {/* Horizontal line connecting timeline to card */}
        {/* <div
          className={`absolute left-1/2 top-[2.15rem] h-px w-5 ${config.dot} opacity-60`}
          aria-hidden="true"
        /> */}

        {/* Event marker */}
        {/* <div
          className={`relative z-10 mt-5 h-7 w-1 shrink-0 rounded-full ${config.dot}`}
          aria-hidden="true"
        /> */}
        {/* <IconDiamonds
          className="relative bg-white z-10 mt-4.5 top-px left-1.5 text-neutral-300 group-hover:text-accent transition-colors"
          size={19}
          fill="currentColor"
        /> */}
        <IconChevronsRight
          className="relative z-10 mt-3.5 left-0.5 bg-white text-neutral-300 group-hover:text-accent transition-colors"
          size={30}
          strokeWidth={2}
        />
      </div>

      {/* Right — Existing card */}
      <div className="flex min-w-0 flex-1 pl-0 pb-1">
        <Link
          to={`${record._id}`}
          className="relative z-10 flex w-full min-w-0 flex-col gap-2 rounded-md border-2 border-neutral-300 bg-white p-3 transition-all duration-200 group hover:border-accent/50 hover:shadow-sm sm:p-4"
        >
          {/* Record Type — plain bold header */}
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
              <h3 className="max-w-full break-words text-lg font-semibold leading-tight transition-colors group-hover:text-accent">
                {record.title}
              </h3>

              <span className="w-fit shrink-0 rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold first-letter:uppercase">
                {record.type}
              </span>
            </div>

            {/* Verified badge */}
            {isVerified && (
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-sky-600">
                <IconRosetteDiscountCheckFilled size={16} />
                Verified
              </span>
            )}
          </div>

          {/* Description */}
          <p className="line-clamp-2 leading-snug text-zinc-700">
            {record.notes}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              {/* Rounded Image */}
              <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                {record.userId ? (
                  <img
                    src={userImage}
                    alt={`${record.userId.firstName} ${record.userId.lastName}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <IconUser className="h-full w-full text-neutral-400" />
                )}
              </div>
              <span className="min-w-0 truncate font-medium text-zinc-600">
                {record.userId
                  ? `${record.userId.firstName} ${record.userId.lastName}`
                  : "Dr. Juan Reyes"}
              </span>
              {isVerified && (
                <IconRosetteDiscountCheckFilled
                  size={14}
                  className="text-sky-600"
                />
              )}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};
