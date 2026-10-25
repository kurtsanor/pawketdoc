import {
  IconArrowLeft,
  IconDotsVertical,
  IconEdit,
  IconStethoscope,
  IconTrash,
  IconVaccine,
  IconPill,
  IconNotes,
  IconCalendar,
  IconClipboardText,
  IconActivityHeartbeat,
  IconFileText,
  IconRosetteDiscountCheckFilled,
  IconMicroscope,
  IconCalendarWeek,
} from "@tabler/icons-react";
import { useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useRouteLoaderData,
} from "react-router-dom";
import type { Record } from "../types/record.types";
import { formatDate } from "@/utils/dateFormatter";
import type { ApiResponse } from "@/shared/types/api-response";
import { userImages } from "@/shared/constants/user-images";
import { getAttachmentById } from "../api/get-attachment";
import toast from "react-hot-toast";
import { useDeleteRecord } from "../hooks/useDeleteRecord";
import { RecordFormModal } from "../components/modals/record-form-modal";

type RecordDetailItem = {
  label: string;
  value: string | undefined;
  icon: React.ReactNode;
  display: "field" | "text";
};

const getRecordDetails = (record: Record): RecordDetailItem[] => {
  switch (record?.type) {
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

type RecordDetailPageProps = {
  dataId: string; // Used to determine which route loader data to use (shared or regular record)
};

export const RecordDetailPage = ({ dataId }: RecordDetailPageProps) => {
  const navigate = useNavigate();
  const { recordId } = useParams<{ recordId: string }>();
  const { mutateAsync: deleteRecord, isPending } = useDeleteRecord();
  const [isActionsDropdownOpen, setIsActionsDropdownOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const record = useRouteLoaderData(dataId) as ApiResponse<Record>;

  const recordData = record?.data!;
  const canEdit = recordData.permissions?.canEdit === true;
  const canDelete = recordData.permissions?.canDelete === true;
  const isVerified = record.data?.userId.isVerified;
  const details = getRecordDetails(recordData);
  const userImage = userImages[Math.floor(Math.random() * userImages.length)];

  const visibleDetails = details.filter(
    (item) => item.value !== undefined && item.value !== "",
  );

  const textDetails = visibleDetails.filter((item) => item.display === "text");

  const fieldDetails = visibleDetails.filter(
    (item) => item.display === "field",
  );

  return (
    <div className="flex w-full justify-center">
      {canEdit && isEditModalOpen && (
        <RecordFormModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          record={recordData}
        />
      )}
      <div className="w-full max-w-6xl p-4 sm:p-6">
        {/* Record navigation and actions */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <Link
            to=".."
            className="inline-flex h-10 min-w-0 items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 sm:px-4"
          >
            <IconArrowLeft size={20} />
            <span className="truncate">Back to records</span>
          </Link>

          <div className="flex shrink-0 items-center gap-1">
            {canEdit && (
              <button
                type="button"
                onClick={() => setIsEditModalOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-300 bg-off-white px-3 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 sm:px-4"
              >
                <IconEdit size={20} />
                <span className="hidden sm:inline">Edit</span>
              </button>
            )}

            {canDelete && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setIsActionsDropdownOpen((previous) => !previous)
                  }
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-300 bg-off-white px-2 py-2 font-medium text-zinc-700 transition-colors hover:cursor-pointer hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  aria-expanded={isActionsDropdownOpen}
                  aria-label="More record actions"
                >
                  <IconDotsVertical size={20} />
                </button>

                {isActionsDropdownOpen && (
                  <div className="absolute right-0 z-20 mt-1.5 w-48 rounded-md border border-neutral-300 bg-white p-1 shadow-sm">
                    <button
                      onClick={async () => {
                        if (!canDelete || isPending) return;
                        await deleteRecord(recordId!);
                        navigate("..");
                      }}
                      type="button"
                      disabled={isPending}
                      className="flex w-full items-center gap-2.5 p-2 text-left text-red-600 transition-colors hover:cursor-pointer hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                    >
                      <IconTrash size={20} className="shrink-0" />
                      <span className="font-medium">Delete Record</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Header */}
        <div className="rounded-md border-neutral-200 p-0">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
                <h1 className="min-w-0 max-w-full break-words text-2xl font-semibold tracking-tight sm:text-3xl">
                  {recordData.title}
                </h1>

                <span className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold first-letter:uppercase">
                  {recordData.type}
                </span>
              </div>

              {/* Entered by */}
              <span className="flex items-center gap-2">
                <div className="relative h-6.5 w-6.5 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                  <img
                    src={userImage}
                    alt={`${recordData.userId.firstName} ${recordData.userId.lastName}`}
                    className="h-full w-full object-cover"
                  />
                </div>

                <span className="min-w-0 truncate font-medium text-zinc-600">
                  {recordData.userId
                    ? `${recordData.userId.firstName} ${recordData.userId.lastName}`
                    : "Dr. Juan Reyes"}
                </span>

                {isVerified && (
                  <IconRosetteDiscountCheckFilled
                    size={14}
                    className="text-sky-600"
                  />
                )}
              </span>

              {/* Date */}
              <p className="flex items-center gap-2">
                <span className="rounded-full bg-neutral-100 p-1">
                  <IconCalendarWeek size={19} stroke={1.5} />
                </span>

                <span className="text-zinc-600 font-medium text-sm">
                  {formatDate(recordData.recordDate)}
                </span>
              </p>
            </div>

            {/* Verification */}
            {isVerified && (
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-sky-600 sm:self-start">
                <IconRosetteDiscountCheckFilled size={16} />
                Verified
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <section className="mt-7 grid gap-4 lg:grid-cols-[1.6fr_0.9fr]">
          {/* Main content */}
          <div>
            {/* About */}
            <div>
              <h2 className="text-xl font-semibold tracking-tight">{`About ${record.data?.title}`}</h2>

              <div className="mt-1 rounded-md border-2 border-neutral-200 bg-white p-4">
                <div className="space-y-6">
                  {/* Narrative information */}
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

                  {/* Structured information */}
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
                    {recordData.weight !== undefined &&
                      recordData.weight !== null && (
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-zinc-700">
                            <IconActivityHeartbeat size={18} />
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-400">
                              Weight
                            </p>
                            <p className="mt-0 text-zinc-900">
                              {recordData.weight} kg
                            </p>
                          </div>
                        </div>
                      )}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="mt-2">
              <h2 className="text-xl font-semibold tracking-tight">Notes</h2>

              <div className="mt-1 rounded-md border-2 border-neutral-200 bg-white p-4">
                <p className="whitespace-pre-wrap leading-relaxed text-zinc-900">
                  {recordData.notes || "No notes available."}
                </p>
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold tracking-tight">
                Attachments
              </h2>
            </div>

            <div className="mt-1 rounded-md border-2 border-neutral-200 bg-white p-4">
              {recordData.attachments && recordData.attachments.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {recordData.attachments.map((attachment) => (
                    <button
                      key={attachment._id}
                      type="button"
                      onClick={async () => {
                        const newTab = window.open("", "_blank");
                        try {
                          const response = await getAttachmentById({
                            recordId: recordData._id,
                            attachmentId: attachment._id,
                          });

                          if (newTab) {
                            newTab.location.href = response.data?.url!;
                          }
                        } catch (error: any) {
                          newTab?.close();
                          console.error(
                            "Error fetching attachment:",
                            error.response,
                          );
                          toast("Failed to fetch attachment.");
                        }
                      }}
                      className="inline-flex max-w-full cursor-pointer break-all text-left font-medium text-accent hover:underline"
                    >
                      {attachment.fileName}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-500">No attachment available.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
