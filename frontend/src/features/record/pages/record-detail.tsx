import {
  IconArrowLeft,
  IconCircleCheck,
  IconAlertCircle,
  IconStethoscope,
  IconVaccine,
  IconPill,
  IconNotes,
  IconPaperclip,
  IconCalendar,
  IconClipboardText,
  IconWeight,
  IconHeartPause,
  IconActivityHeartbeat,
  IconFileText,
  IconRosetteDiscountCheckFilled,
} from "@tabler/icons-react";

type RecordType =
  | "consultation"
  | "surgery"
  | "delivery"
  | "diagnosis"
  | "treatment"
  | "medication"
  | "observation"
  | "note";

type VerificationStatus = "verified" | "unverified";

interface HealthRecordDetail {
  id: string;
  recordType: RecordType;
  title: string;
  description: string;
  dateRecorded: string;
  verificationStatus: VerificationStatus;
  enteredBy: string;
  category?: string;
  attachmentUrl?: string;
  petName: string;
  metadata?: Record<string, any>;
}

const recordTypeConfig: Record<
  RecordType,
  {
    label: string;
    icon: React.ReactNode;
    color: string;
  }
> = {
  consultation: {
    label: "Consultation",
    icon: <IconClipboardText size={16} />,
    color: "text-[#1971C2]",
  },
  surgery: {
    label: "Surgery",
    icon: <IconActivityHeartbeat size={16} />,
    color: "text-[#6741D9]",
  },
  delivery: {
    label: "Delivery",
    icon: <IconHeartPause size={16} />,
    color: "text-[#F08C00]",
  },
  diagnosis: {
    label: "Diagnosis",
    icon: <IconStethoscope size={16} />,
    color: "text-[#1971C2]",
  },
  treatment: {
    label: "Treatment",
    icon: <IconVaccine size={16} />,
    color: "text-[#6741D9]",
  },
  medication: {
    label: "Medication",
    icon: <IconPill size={16} />,
    color: "text-[#F08C00]",
  },
  observation: {
    label: "Observation",
    icon: <IconNotes size={16} />,
    color: "text-zinc-500",
  },
  note: {
    label: "Note",
    icon: <IconNotes size={16} />,
    color: "text-zinc-500",
  },
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const getBasicDetails = (record: HealthRecordDetail) => {
  const m = record.metadata ?? {};

  if (record.recordType === "consultation") {
    return [
      { label: "Reason for Visit", value: m.reasonForVisit },
      {
        label: "Weight",
        value: m.weightKg != null ? `${m.weightKg} kg` : undefined,
      },
      {
        label: "Temperature",
        value: m.vitals?.tempC != null ? `${m.vitals.tempC} °C` : undefined,
      },
      {
        label: "Heart Rate",
        value: m.vitals?.hrBpm != null ? `${m.vitals.hrBpm} bpm` : undefined,
      },
      {
        label: "Respiratory Rate",
        value: m.vitals?.rrBpm != null ? `${m.vitals.rrBpm} bpm` : undefined,
      },
      { label: "Subjective", value: m.soap?.subjective },
      { label: "Objective", value: m.soap?.objective },
      { label: "Assessment", value: m.soap?.assessment },
      { label: "Plan", value: m.soap?.plan },
    ].filter((item) => item.value !== undefined && item.value !== "");
  }

  if (record.recordType === "surgery") {
    return [
      { label: "Procedure Name", value: m.procedureName },
      { label: "Home Medications", value: m.homeMedications },
      { label: "ASA Status", value: m.asaStatus },
      { label: "Surgeon ID", value: m.surgeonId?.toString?.() ?? m.surgeonId },
      {
        label: "Anesthesia Log",
        value: Array.isArray(m.anesthesiaLog)
          ? m.anesthesiaLog
              .map(
                (entry: any) =>
                  `${entry.timestamp} — SpO2 ${entry.spo2}, BP ${entry.bp}`,
              )
              .join("\n")
          : undefined,
      },
    ].filter((item) => item.value !== undefined && item.value !== "");
  }

  if (record.recordType === "delivery") {
    return [
      { label: "Total Born", value: m.totalBorn },
      { label: "Live Born", value: m.liveBorn },
      { label: "Stillborn", value: m.stillborn },
      {
        label: "Offspring",
        value: Array.isArray(m.offspring)
          ? m.offspring
              .map(
                (item: any) =>
                  `#${item.sequence} — ${item.sex}, ${item.weightGrams}g, ${item.status}`,
              )
              .join("\n")
          : undefined,
      },
    ].filter((item) => item.value !== undefined && item.value !== "");
  }

  return [];
};

export const RecordDetailPage = () => {
  const record: HealthRecordDetail = {
    id: "1",
    recordType: "consultation",
    title: "Vomiting and Lethargy",
    description:
      "Clinical consultation for vomiting and reduced energy. Full record details are shown below with the relevant metadata and attached documents.",
    dateRecorded: "2025-03-10",
    verificationStatus: "verified",
    enteredBy: "Dr. Maria Santos",
    category: "Illness",
    attachmentUrl: "https://example.com/document.pdf",
    petName: "Mikado",
    metadata: {
      reasonForVisit: "Vomiting and lethargy",
      weightKg: 24.5,
      vitals: { tempC: 38.5, hrBpm: 110, rrBpm: 24 },
      soap: {
        subjective: "Owner reports 3x vomiting since last night...",
        objective: "Abdomen mildly tense on palpation...",
        assessment: "Acute Gastroenteritis",
        plan: "Subcutaneous fluids, antiemetics, bland diet for 3 days.",
      },
    },
  };

  const config = recordTypeConfig[record.recordType];
  const isVerified = record.verificationStatus === "verified";
  const details = getBasicDetails(record);

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-8">
        <button className="mb-4 inline-flex items-center gap-2 font-medium text-zinc-500 hover:text-zinc-800">
          <IconArrowLeft size={18} />
          Back to records
        </button>

        <div className="rounded-md border border-neutral-200 bg-white p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col">
              <p className="text-lg text-zinc-500">{config.label}</p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {record.title}
              </h1>

              <p className="mt-3 flex items-start gap-1 text-sm font-medium text-zinc-500">
                <IconCalendar size={16} />
                <span>{formatDate(record.dateRecorded)}</span>
              </p>
            </div>

            {/* Verified badge */}
            {isVerified && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 shrink-0">
                <IconRosetteDiscountCheckFilled size={16} />
                Verified
              </span>
            )}
          </div>
        </div>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <div className="rounded-md border border-neutral-200 bg-white p-4">
            <div className="flex items-center gap-2">
              <IconFileText className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Record Details</h2>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  Full Description
                </p>
                <p className="mt-2 leading-relaxed text-zinc-700">
                  {record.description}
                </p>
              </div>

              <div className="">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  Clinical Details
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {details.map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-zinc-700">
                        <IconFileText size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          {item.label}
                        </p>
                        <p className="mt-1 whitespace-pre-line text-sm font-medium text-zinc-900">
                          {String(item.value)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-neutral-200 bg-white p-4">
            <div className="flex items-center gap-2">
              <IconPaperclip className="h-5 w-5 text-zinc-600" />
              <h2 className="text-lg font-semibold">Attachment</h2>
            </div>

            {record.attachmentUrl ? (
              <a
                href={record.attachmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-medium text-accent hover:underline"
              >
                View attached document
              </a>
            ) : (
              <p className="mt-4 text-sm text-zinc-500">
                No attachment available.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
