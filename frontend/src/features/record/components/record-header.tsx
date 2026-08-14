import { Header } from "@/shared/components/header";
import { IconFilter, IconPlus } from "@tabler/icons-react";

interface RecordHeaderProps {
  setIsModalOpen: (isOpen: boolean) => void;
}

/**
 * Header component for the health records section, displaying the title, subtitle, and action buttons for filtering and adding records.
 * @param param0 The props for the RecordHeader component, including the function to set the modal open state.
 * @returns The rendered RecordHeader component.
 */
export const RecordHeader = ({ setIsModalOpen }: RecordHeaderProps) => {
  return (
    <div className="flex items-center justify-between">
      <Header
        title="Health Records"
        subtitle="Track your pet's checkups, vaccinations, and care history"
      />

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
  );
};
