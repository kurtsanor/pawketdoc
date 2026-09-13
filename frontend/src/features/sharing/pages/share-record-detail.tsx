import {
  IconArrowLeft,
  IconCalendar,
  IconCalendarWeek,
  IconFileText,
  IconRosetteDiscountCheckFilled,
  IconStethoscope,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { Record } from "@/features/record/types/record.types";
import { formatDate } from "@/utils/dateFormatter";

const record: Record = {
  _id: "shared-record-1",
  petId: "shared-mikado",
  type: "Medical Examination",
  title: "Upper respiratory infection",
  notes:
    "Mikado should rest and stay hydrated while recovering. Return for a follow-up examination if symptoms persist or worsen.",
  recordDate: new Date("2025-03-10"),
  findings:
    "Mild nasal discharge and occasional sneezing. Temperature and breathing rate are within normal limits.",
  diagnosis: "Mild upper respiratory infection",
  userId: {
    _id: "shared-vet-1",
    firstName: "Maria",
    lastName: "Santos",
    role: "veterinarian",
    isVerified: true,
  },
  attachments: [
    {
      _id: "shared-attachment-1",
      fileName: "examination-summary.pdf",
      mimeType: "application/pdf",
      resourceType: "document",
      format: "pdf",
    },
  ],
};

const details = [
  {
    label: "Findings",
    value: record.findings,
    icon: <IconStethoscope size={18} />,
    display: "text",
  },
  {
    label: "Diagnosis",
    value: record.diagnosis,
    icon: <IconFileText size={18} />,
    display: "text",
  },
];

export const ShareRecordDetailPage = () => {
  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-0">
        <Link
          to=".."
          className="mb-4 inline-flex items-center gap-2 font-medium text-accent hover:text-green-700"
        >
          <IconArrowLeft size={18} />
          Back to records
        </Link>

        <div className="rounded-md border-neutral-200 p-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {record.title}
                </h1>
                <span className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold">
                  {record.type}
                </span>
              </div>

              <span className="flex items-center gap-1.5">
                <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                  <img
                    src="https://ui-avatars.com/api/?name=Maria+Santos&background=0D8ABC&color=fff&size=32"
                    alt="Maria Santos"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-medium text-zinc-600">
                  {record.userId.firstName} {record.userId.lastName}
                </span>
                <IconRosetteDiscountCheckFilled
                  size={14}
                  className="text-sky-600"
                />
              </span>

              <p className="mt-3 flex items-center gap-2 text-base font-medium">
                <span className="rounded-full bg-neutral-100 p-1">
                  <IconCalendarWeek size={22} stroke={1.5} />
                </span>
                <span>{formatDate(record.recordDate)}</span>
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-sky-600">
              <IconRosetteDiscountCheckFilled size={16} />
              Verified
            </span>
          </div>
        </div>

        <section className="mt-7 grid gap-4 lg:grid-cols-[1.6fr_0.9fr]">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              About {record.title}
            </h2>
            <div className="mt-1 rounded-md border border-neutral-200 bg-white p-4">
              <div className="space-y-5">
                {details.map((detail) => (
                  <div key={detail.label}>
                    <p className="text-sm font-medium tracking-wide text-zinc-400">
                      {detail.label}
                    </p>
                    <p className="mt-0 whitespace-pre-wrap leading-relaxed text-zinc-900">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2">
              <h2 className="text-xl font-semibold tracking-tight">Notes</h2>
              <div className="mt-1 rounded-md border border-neutral-200 bg-white p-4">
                <p className="whitespace-pre-wrap leading-relaxed text-zinc-900">
                  {record.notes}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Attachments
            </h2>
            <div className="mt-1 rounded-md border border-neutral-200 bg-white p-4">
              <div className="flex flex-col gap-3">
                {record.attachments?.map((attachment) => (
                  <div key={attachment._id} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-zinc-700">
                      <IconFileText size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-accent">
                        {attachment.fileName}
                      </p>
                      <p className="flex items-center gap-1 text-sm text-zinc-400">
                        <IconCalendar size={14} /> Shared document
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
