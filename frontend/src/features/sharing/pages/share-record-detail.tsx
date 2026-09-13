import {
  IconArrowLeft,
  IconCalendar,
  IconCalendarWeek,
  IconActivityHeartbeat,
  IconClipboardText,
  IconFileText,
  IconMicroscope,
  IconNotes,
  IconPill,
  IconRosetteDiscountCheckFilled,
  IconStethoscope,
  IconVaccine,
} from "@tabler/icons-react";
import { Link, useParams } from "react-router-dom";
import type { Record } from "@/features/record/types/record.types";
import { formatDate } from "@/utils/dateFormatter";
import { useSharedRecord } from "../hooks/useSharedRecord";

// const record: Record = {
//   _id: "shared-record-1",
//   petId: "shared-mikado",
//   type: "Medical Examination",
//   title: "Upper respiratory infection",
//   notes:
//     "Mikado should rest and stay hydrated while recovering. Return for a follow-up examination if symptoms persist or worsen.",
//   recordDate: new Date("2025-03-10"),
//   findings:
//     "Mild nasal discharge and occasional sneezing. Temperature and breathing rate are within normal limits.",
//   diagnosis: "Mild upper respiratory infection",
//   userId: {
//     _id: "shared-vet-1",
//     firstName: "Maria",
//     lastName: "Santos",
//     role: "veterinarian",
//     isVerified: true,
//   },
//   attachments: [
//     {
//       _id: "shared-attachment-1",
//       fileName: "examination-summary.pdf",
//       mimeType: "application/pdf",
//       resourceType: "document",
//       format: "pdf",
//     },
//   ],
// };

type RecordDetailItem = {
  label: string;
  value: string | undefined;
  icon: React.ReactNode;
  display: "field" | "text";
};

const getRecordDetails = (record: Record): RecordDetailItem[] => {
  switch (record.type) {
    case "Vaccination":
      return [
        {
          label: "Vaccine Name",
          value: record.vaccineName,
          icon: <IconVaccine size={18} />,
          display: "field",
        },
        {
          label: "Manufacturer",
          value: record.manufacturer,
          icon: <IconFileText size={18} />,
          display: "field",
        },
        {
          label: "Batch Number",
          value: record.batchNumber,
          icon: <IconClipboardText size={18} />,
          display: "field",
        },
        {
          label: "Next Due Date",
          value: record.nextDueDate
            ? formatDate(record.nextDueDate)
            : undefined,
          icon: <IconCalendar size={18} />,
          display: "field",
        },
      ];
    case "Medical Examination":
      return [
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
    case "Treatment":
      return [
        {
          label: "Treatment Name",
          value: record.treatmentName,
          icon: <IconActivityHeartbeat size={18} />,
          display: "field",
        },
        {
          label: "Description",
          value: record.description,
          icon: <IconFileText size={18} />,
          display: "text",
        },
      ];
    case "Medication":
      return [
        {
          label: "Medication Name",
          value: record.medicationName,
          icon: <IconPill size={18} />,
          display: "field",
        },
        {
          label: "Dosage",
          value: record.dosage,
          icon: <IconFileText size={18} />,
          display: "field",
        },
        {
          label: "Frequency",
          value: record.frequency,
          icon: <IconActivityHeartbeat size={18} />,
          display: "field",
        },
        {
          label: "Duration",
          value: record.duration,
          icon: <IconCalendar size={18} />,
          display: "field",
        },
      ];
    case "Laboratory Test":
      return [
        {
          label: "Test Name",
          value: record.testName,
          icon: <IconMicroscope size={18} />,
          display: "field",
        },
        {
          label: "Results",
          value: record.results,
          icon: <IconFileText size={18} />,
          display: "text",
        },
      ];
    case "Procedure":
      return [
        {
          label: "Procedure Name",
          value: record.procedureName,
          icon: <IconClipboardText size={18} />,
          display: "field",
        },
        {
          label: "Procedure Type",
          value: record.procedureType,
          icon: <IconActivityHeartbeat size={18} />,
          display: "field",
        },
        {
          label: "Description",
          value: record.description,
          icon: <IconFileText size={18} />,
          display: "text",
        },
      ];
    case "Observation":
      return [
        {
          label: "Symptoms",
          value: record.symptoms,
          icon: <IconNotes size={18} />,
          display: "text",
        },
        {
          label: "Category",
          value: record.category,
          icon: <IconFileText size={18} />,
          display: "field",
        },
      ];
  }
};

export const ShareRecordDetailPage = () => {
  const { token, recordId } = useParams<{ token: string; recordId: string }>();

  const { data: record, isLoading } = useSharedRecord(token!, recordId!);
  const recordData = record?.data;
  const visibleDetails = recordData
    ? getRecordDetails(recordData).filter(
        (item) => item.value !== undefined && item.value !== "",
      )
    : [];
  const textDetails = visibleDetails.filter((item) => item.display === "text");
  const fieldDetails = visibleDetails.filter(
    (item) => item.display === "field",
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }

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
                  {record?.data?.title}
                </h1>
                <span className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold">
                  {record?.data?.type}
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
                  {record?.data?.userId?.firstName}{" "}
                  {record?.data?.userId?.lastName}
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
                <span>{formatDate(record?.data?.recordDate!)}</span>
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
              About {record?.data?.title}
            </h2>
            <div className="mt-1 rounded-md border border-neutral-200 bg-white p-4">
              <div className="space-y-5">
                {textDetails.length > 0 && (
                  <div className="space-y-5">
                    {textDetails.map((item) => (
                      <div key={item.label}>
                        <p className="text-sm font-medium tracking-wide text-zinc-400">
                          {item.label}
                        </p>
                        <p className="mt-0 whitespace-pre-wrap leading-relaxed text-zinc-900">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {fieldDetails.length > 0 && (
                  <div>
                    {textDetails.length > 0 && (
                      <p className="mb-3 text-sm font-medium tracking-wide text-zinc-400">
                        Details
                      </p>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2">
                      {fieldDetails.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-start gap-3"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-zinc-700">
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-400">
                              {item.label}
                            </p>
                            <p className="mt-0 text-zinc-900">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-2">
              <h2 className="text-xl font-semibold tracking-tight">Notes</h2>
              <div className="mt-1 rounded-md border border-neutral-200 bg-white p-4">
                <p className="whitespace-pre-wrap leading-relaxed text-zinc-900">
                  {record?.data?.notes}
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
                {record?.data?.attachments?.length === 0 && (
                  <p className="text-zinc-500">No attachments available.</p>
                )}
                {record?.data?.attachments?.map((attachment) => (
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
