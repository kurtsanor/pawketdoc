import {
  IconPlus,
  IconFilter,
  IconStethoscope,
  IconVaccine,
  IconNotes,
  IconPill,
  IconPaperclip,
  IconRosetteDiscountCheckFilled,
} from "@tabler/icons-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { RecordFormModal } from "../components/modals/record-form-modal";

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

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const PetRecordsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <div className="flex flex-col w-full max-w-5xl gap-5 p-8">
      {isModalOpen && (
        <RecordFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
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
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors"
          >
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
                    className={`w-4 h-4 rounded-full border-4 border-accent shadow-md shrink-0 mt-3 z-10 bg-white`}
                  />
                  {!isLast && (
                    <div className="w-0.5 flex-1 bg-neutral-200 mt-1" />
                  )}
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
                    <p className="leading-relaxed text-zinc-700">
                      {record.description}
                    </p>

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
          })}
        </div>
      )}
    </div>
  );
};
