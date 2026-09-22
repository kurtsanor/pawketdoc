import { formatMonthDay, formatYear } from "@/utils/dateFormatter";
import {
  IconRosetteDiscountCheckFilled,
  IconUser,
  IconChevronsRight,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { Record } from "../types/record.types";

interface ClinicalTimelineItemProps {
  record: Record;
}

export const ClinicalTimelineItem = ({ record }: ClinicalTimelineItemProps) => {
  const pet = typeof record.petId === "string" ? undefined : record.petId;
  const isVerified = true;

  return (
    <div key={record._id} className="flex gap-0 group">
      {/* Left — Date */}
      <div className="flex w-24 shrink-0 flex-col items-end pr-4 pt-5.5 gap-1 bg-neutral-100">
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
          size={35}
          strokeWidth={2}
        />
      </div>

      {/* Right — Existing card */}
      <div className="flex min-w-0 flex-1 pl-0 pb-1">
        <Link
          to={
            pet
              ? `/pets/${pet._id}/records/${record._id}`
              : `/clinical-records/${record._id}`
          }
          className="relative z-10 flex w-full flex-col gap-2 rounded-md border-neutral-200 bg-white p-4 transition-shadow group"
        >
          {/* Record Type — plain bold header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <h3 className="truncate text-lg font-semibold leading-tight transition-colors group-hover:text-accent">
                {record.title}
              </h3>

              <span className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm first-letter:uppercase">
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
          <p className="leading-snug text-zinc-700">{record.notes}</p>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              {/* Rounded Image */}
              <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                {pet?.photoUrl ? (
                  <img
                    src={pet.photoUrl}
                    alt={pet.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <IconUser className="h-full w-full text-neutral-400" />
                )}
              </div>
              <span className="font-medium text-zinc-600">
                {pet?.name ?? "Unknown pet"}
              </span>
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};
