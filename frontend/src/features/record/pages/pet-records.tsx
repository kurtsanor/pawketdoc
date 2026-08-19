import { useState } from "react";
import { RecordFormModal } from "../components/modals/record-form-modal";
import { RecordHeader } from "../components/record-header";
import { TimelineItem, type HealthRecord } from "../components/timeline-item";

const records: HealthRecord[] = [
  {
    id: "1",
    title: "Upper respiratory infection",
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
    title: "Medication prescription",
    recordType: "medication",
    description: "Amoxicillin 50mg — twice daily for 7 days.",
    dateRecorded: "2025-03-10",
    verificationStatus: "verified",
    enteredBy: "Dr. Maria Santos",
  },
  {
    id: "3",
    title: "Small observation",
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
    title: "Wound treatment",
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
    title: "Short note",
    recordType: "note",
    description:
      "Mikado tends to be anxious during vet visits. Recommend gentle handling.",
    dateRecorded: "2024-11-05",
    verificationStatus: "unverified",
    enteredBy: "Owner",
  },
];

/**
 * Renders the pet records page with a timeline of health records.
 * @returns The pet records page.
 */
export const PetRecordsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col w-full max-w-5xl gap-5 p-8">
      {isModalOpen && (
        <RecordFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <RecordHeader setIsModalOpen={setIsModalOpen} />

      {/* Timeline */}
      {records.length === 0 ? (
        <div className="border border-neutral-200 rounded-md p-10 text-center text-zinc-400 text-sm">
          No health records found. Add the first record for Mikado.
        </div>
      ) : (
        <div className="flex flex-col">
          {records.map((record, index) => {
            const isLast = index === records.length - 1;

            return <TimelineItem record={record} isLast={isLast} />;
          })}
        </div>
      )}
    </div>
  );
};
