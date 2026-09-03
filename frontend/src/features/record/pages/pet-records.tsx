import { useState } from "react";
import { RecordFormModal } from "../components/modals/record-form-modal";
import { RecordHeader } from "../components/record-header";
import { TimelineItem } from "../components/timeline-item";
import { useRecords } from "../hooks/useRecords";
import { useParams } from "react-router-dom";

/**
 * Renders the pet records page with a timeline of health records.
 * @returns The pet records page.
 */
export const PetRecordsPage = () => {
  const { petId } = useParams() as { petId: string };
  const { data: records, isLoading, isError } = useRecords(petId);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">Loading...</div>
    );
  }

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
      {records?.data?.records.length === 0 ? (
        <div className="border border-neutral-200 rounded-md p-10 text-center text-zinc-400 text-sm">
          No health records found. Add the first record for Mikado.
        </div>
      ) : (
        <div className="flex flex-col">
          {records?.data?.records.map((record, index) => {
            return <TimelineItem key={record._id} record={record} />;
          })}
        </div>
      )}
    </div>
  );
};
