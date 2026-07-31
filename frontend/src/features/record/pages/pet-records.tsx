import {
  IconPlus,
  IconFilter,
  IconStethoscope,
  IconVaccine,
  IconNotes,
  IconPill,
  IconCircleCheck,
  IconAlertCircle,
  IconPaperclip,
} from "@tabler/icons-react";

type RecordType =
  | "diagnosis"
  | "treatment"
  | "medication"
  | "observation"
  | "note";
type VerificationStatus = "verified" | "unverified";

interface HealthRecord {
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
    bg: string;
    dot: string;
  }
> = {
  diagnosis: {
    label: "Diagnosis",
    icon: <IconStethoscope size={14} />,
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
    dot: "bg-blue-500 border-blue-300",
  },
  treatment: {
    label: "Treatment",
    icon: <IconVaccine size={14} />,
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
    dot: "bg-purple-500 border-purple-300",
  },
  medication: {
    label: "Medication",
    icon: <IconPill size={14} />,
    color: "text-orange-700",
    bg: "bg-orange-50 border-orange-200",
    dot: "bg-orange-500 border-orange-300",
  },
  observation: {
    label: "Observation",
    icon: <IconNotes size={14} />,
    color: "text-zinc-700",
    bg: "bg-zinc-50 border-zinc-200",
    dot: "bg-zinc-400 border-zinc-300",
  },
  note: {
    label: "Note",
    icon: <IconNotes size={14} />,
    color: "text-zinc-700",
    bg: "bg-zinc-50 border-zinc-200",
    dot: "bg-zinc-400 border-zinc-300",
  },
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const PetRecordsPage = () => {
  const records: HealthRecord[] = [
    {
      id: "1",
      recordType: "diagnosis",
      description:
        "Mild upper respiratory infection. Prescribed antibiotics for 7 days.",
      dateRecorded: "2025-03-10",
      verificationStatus: "verified",
      enteredBy: "Dr. Maria Santos",
      category: "Illness",
    },
    {
      id: "2",
      recordType: "medication",
      description: "Amoxicillin 50mg — twice daily for 7 days.",
      dateRecorded: "2025-03-10",
      verificationStatus: "verified",
      enteredBy: "Dr. Maria Santos",
    },
    {
      id: "3",
      recordType: "observation",
      description:
        "Noticed sneezing and mild lethargy. No fever detected at home.",
      dateRecorded: "2025-03-08",
      verificationStatus: "unverified",
      enteredBy: "Owner",
      category: "Illness",
    },
    {
      id: "4",
      recordType: "treatment",
      description:
        "Post-neuter wound check. Healing well, no signs of infection.",
      dateRecorded: "2025-01-20",
      verificationStatus: "verified",
      enteredBy: "Dr. Juan Reyes",
      category: "Post-surgery",
    },
    {
      id: "5",
      recordType: "note",
      description:
        "Mikado tends to be anxious during vet visits. Recommend gentle handling.",
      dateRecorded: "2024-11-05",
      verificationStatus: "unverified",
      enteredBy: "Owner",
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl gap-5 p-4">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Health Records</h1>
          <p className="text-zinc-500 text-lg">
            Viewing records for{" "}
            <span className="font-medium text-zinc-700">Mikado</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
            <IconFilter size={20} />
            Filter
          </button>
          <button className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors">
            <IconPlus size={20} />
            Add Record
          </button>
        </div>
      </div>

      {/* Timeline */}
      {records.length === 0 ? (
        <div className="border border-neutral-200 rounded-md p-10 text-center text-zinc-400 text-sm">
          No health records found. Add the first record for Mikado.
        </div>
      ) : (
        <div className="flex flex-col">
          {records.map((record, index) => {
            const config = recordTypeConfig[record.recordType];
            const isVerified = record.verificationStatus === "verified";
            const isLast = index === records.length - 1;

            return (
              <div key={record.id} className="flex gap-0">
                {/* Left — Date */}
                <div className="w-24 shrink-0 flex flex-col items-end pt-3.5 pr-4">
                  <span className="text-xs font-medium text-zinc-500 text-right leading-tight">
                    {formatDate(record.dateRecorded)}
                  </span>
                </div>

                {/* Center — Dot and Line */}
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-accent shadow-md shrink-0 mt-3 z-10 bg-accent`}
                  />
                  {!isLast && (
                    <div className="w-0.5 flex-1 bg-neutral-200 mt-1" />
                  )}
                </div>

                {/* Right — Card */}
                <div className="flex-1 pl-4 pb-6">
                  <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-3 hover:shadow-sm transition-shadow">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Record Type Badge */}
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium border ${config.bg} ${config.color}`}
                        >
                          {config.icon}
                          {config.label}
                        </span>

                        {/* Category Tag */}
                        {record.category && (
                          <span className="text-sm text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full border border-zinc-200">
                            {record.category}
                          </span>
                        )}
                      </div>

                      {/* Verification Badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${
                          isVerified
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-yellow-50 text-yellow-700 border-yellow-200"
                        }`}
                      >
                        {isVerified ? (
                          <IconCircleCheck size={13} />
                        ) : (
                          <IconAlertCircle size={13} />
                        )}
                        {isVerified ? "Verified" : "Unverified"}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="leading-relaxed">{record.description}</p>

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
                      <span>
                        Entered by{" "}
                        <span className="font-medium text-zinc-600">
                          {record.enteredBy}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
