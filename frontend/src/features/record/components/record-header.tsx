import { Header } from "@/shared/components/header";
import { IconFilter, IconPlus, IconSearch } from "@tabler/icons-react";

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
    <>
      <Header
        title="Records"
        subtitle="A comprehensive timeline of health history."
      />
      <div className="flex items-center justify-between">
        <div className="relative max-w-xs w-full">
          {/* Search Icon Container */}
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <IconSearch className="h-5 w-5 text-gray-400" />
          </div>
          {/* Input Field */}
          <input
            type="text"
            className="border border-neutral-300 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 w-full"
            placeholder="Title, Description, or Date"
          />
        </div>

        <div className="flex gap-2">
          <button className="bg-off-white hover:cursor-pointer border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3">
            <IconFilter size={20} />
            Filter
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-accent hover:bg-accent-hover hover:cursor-pointer inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
          >
            <IconPlus size={20} />
            Add Record
          </button>
        </div>
      </div>
    </>
  );
};
