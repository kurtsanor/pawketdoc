import { formatDate } from "@/utils/dateFormatter";
import {
  IconStethoscope,
  IconVaccine,
  IconPill,
  IconNotes,
  IconRosetteDiscountCheckFilled,
  IconUser,
  IconChevronsRight,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

interface TimelineItemProps {
  record: HealthRecord;
  config: {
    label: string;
    icon: React.ReactNode;
    color: string;
    dot: string;
  };
  isLast: boolean;
}

type RecordType =
  | "diagnosis"
  | "treatment"
  | "medication"
  | "observation"
  | "note";

type VerificationStatus = "verified" | "unverified";

export interface HealthRecord {
  id: string;
  title: string;
  recordType: RecordType;
  description: string;
  dateRecorded: string;
  verificationStatus: VerificationStatus;
  enteredBy: string;
  category?: string;
  attachmentUrl?: string;
}

const recordTypeConfig: Record<
  RecordType,
  {
    label: string;
    icon: React.ReactNode;
    color: string;
    dot: string;
  }
> = {
  diagnosis: {
    label: "Diagnosis",
    icon: <IconStethoscope size={15} />,
    color: "text-[#1971C2]",
    dot: "bg-[#315c72]",
  },
  treatment: {
    label: "Treatment",
    icon: <IconVaccine size={15} />,
    color: "text-[#6741D9]",
    dot: "bg-[#785447]",
  },
  medication: {
    label: "Medication",
    icon: <IconPill size={15} />,
    color: "text-[#F08C00]",
    dot: "bg-[#96702f]",
  },
  observation: {
    label: "Observation",
    icon: <IconNotes size={15} />,
    color: "text-zinc-500",
    dot: "bg-[#61706f]",
  },
  note: {
    label: "Note",
    icon: <IconNotes size={15} />,
    color: "text-zinc-500",
    dot: "bg-[#61706f]",
  },
};

/**
 * Renders a single health record timeline item.
 */
export const TimelineItem = ({
  record,
  isLast,
}: {
  record: TimelineItemProps["record"];
  isLast: boolean;
}) => {
  const config = recordTypeConfig[record.recordType];
  const isVerified = record.verificationStatus === "verified";

  return (
    <div key={record.id} className="flex gap-0 group">
      {/* Left — Date */}
      <div className="flex w-24 shrink-0 flex-col items-end pr-4 pt-5.5">
        <span className="text-right text-xs font-medium leading-tight text-zinc-500">
          {formatDate(record.dateRecorded)}
        </span>
      </div>

      {/* Timeline column */}
      <div className="relative flex shrink-0 justify-center">
        {/* Continuous vertical line */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#dfe5e3]"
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
          className="relative z-10 mt-3.5 left-1.5 bg-white text-neutral-300 group-hover:text-accent transition-colors"
          size={30}
        />
      </div>

      {/* Right — Existing card */}
      <div className="flex min-w-0 flex-1 pl-4 pb-6">
        <Link
          to={`${record.id}`}
          className="relative z-10 flex w-full flex-col gap-2 rounded-md border border-neutral-200 bg-white p-4 transition-shadow hover:shadow-sm"
        >
          {/* Record Type — plain bold header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <h3 className="truncate text-lg font-semibold">{record.title}</h3>

              <span className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm first-letter:uppercase">
                {record.recordType}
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
          <p className="leading-relaxed text-zinc-700">{record.description}</p>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-2 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <IconUser size={14} />
              <span className="font-medium text-zinc-600">
                {record.enteredBy}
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
