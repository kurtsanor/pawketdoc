import { TimelineItem } from "@/features/record/components/timeline-item";
import type { Record } from "@/features/record/types/record.types";

const records: Record[] = [
  {
    _id: "shared-record-1",
    petId: "1",
    type: "Medical Examination",
    title: "Upper respiratory infection",
    notes:
      "Mild upper respiratory infection. Prescribed antibiotics for 7 days.",
    recordDate: new Date("2025-03-10"),
    userId: {
      _id: "shared-vet-1",
      firstName: "Maria",
      lastName: "Santos",
      role: "veterinarian",
      isVerified: true,
    },
  },
  {
    _id: "shared-record-2",
    petId: "1",
    type: "Medication",
    title: "Amoxicillin",
    notes: "50mg twice daily for 7 days.",
    recordDate: new Date("2025-03-10"),
    userId: {
      _id: "shared-vet-1",
      firstName: "Maria",
      lastName: "Santos",
      role: "veterinarian",
      isVerified: true,
    },
  },
  {
    _id: "shared-record-3",
    petId: "1",
    type: "Observation",
    title: "Sneezing and mild lethargy",
    notes: "Noticed sneezing and mild lethargy. No fever detected at home.",
    recordDate: new Date("2025-03-08"),
    userId: {
      _id: "shared-owner",
      firstName: "Mikado's",
      lastName: "Owner",
      role: "pet-owner",
      isVerified: false,
    },
  },
];

export const SharedPetRecordsPage = () => {
  return (
    <div className="flex flex-col gap-3">
      {records.length === 0 ? (
        <div className="rounded-md border border-neutral-200 p-10 text-center text-zinc-400 text-sm">
          No health records found. Add the first record for Mikado.
        </div>
      ) : (
        <div className="flex flex-col">
          {records.map((record) => (
            <TimelineItem key={record._id} record={record} />
          ))}
        </div>
      )}
    </div>
  );
};
