import { formatDate } from "@/utils/dateFormatter";
import {
  IconStethoscope,
  IconVaccine,
  IconPill,
  IconNotes,
  IconRosetteDiscountCheckFilled,
  IconPaperclip,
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
    dot: "bg-blue-500",
  },
  treatment: {
    label: "Treatment",
    icon: <IconVaccine size={15} />,
    color: "text-[#6741D9]",
    dot: "bg-purple-500",
  },
  medication: {
    label: "Medication",
    icon: <IconPill size={15} />,
    color: "text-[#F08C00]",
    dot: "bg-orange-500",
  },
  observation: {
    label: "Observation",
    icon: <IconNotes size={15} />,
    color: "text-zinc-500",
    dot: "bg-zinc-400",
  },
  note: {
    label: "Note",
    icon: <IconNotes size={15} />,
    color: "text-zinc-500",
    dot: "bg-zinc-400",
  },
};

/**
 * Renders a single item in the health records timeline.
 * @param param0 the props containing the health record and its configuration.
 * @returns the rendered timeline item component.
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
    <div key={record.id} className="flex gap-0">
      {/* Left — Date */}
      <div className="w-24 shrink-0 flex flex-col items-end pt-5.5 pr-4">
        <span className="text-xs font-medium text-zinc-500 text-right leading-tight">
          {formatDate(record.dateRecorded)}
        </span>
      </div>

      {/* Center — Dot and Line */}
      <div className="flex flex-col items-center shrink-0">
        <div className="border border-accent rounded-full shrink-0 mt-5 z-10">
          <div
            className={`w-4 h-4 rounded-full border-3 border-white shadow-md bg-accent`}
          />
        </div>

        {!isLast && <div className="w-px flex-1 bg-neutral-200 mt-1" />}
      </div>

      {/* Right — Card */}
      <div className="flex-1 pl-4 pb-6">
        <Link
          to={`${record.id}`}
          className="border border-neutral-200 rounded-md p-4 flex flex-col gap-2 hover:shadow-sm transition-shadow"
        >
          {/* Record Type — plain bold header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`${config.color}`}>{config.icon}</span>
              <h3 className={`font-bold text-base ${config.color}`}>
                {config.label}
              </h3>
              {record.category && (
                <span className="text-xs text-zinc-400">
                  · {record.category}
                </span>
              )}
            </div>

            {/* Verified badge */}
            {isVerified && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 shrink-0">
                <IconRosetteDiscountCheckFilled size={16} />
                Verified
              </span>
            )}
          </div>

          {/* Description */}
          <p className="leading-relaxed text-zinc-700">{record.description}</p>

          {/* Attachment */}
          {record.attachmentUrl && (
            <a
              href={record.attachmentUrl}
              className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconPaperclip size={13} />
              View attached document
            </a>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between text-sm text-zinc-400 pt-2 border-t border-neutral-100">
            <span className="flex items-center gap-1.5">
              Created by{" "}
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
