import { useEffect, useState } from "react";
import { RecordFormModal } from "../components/modals/record-form-modal";
import { RecordHeader } from "../components/record-header";
import { TimelineItem } from "../components/timeline-item";
import { useRecords } from "../hooks/useRecords";
import { useParams } from "react-router-dom";
import { IconChevronDown } from "@tabler/icons-react";
import type { RecordType } from "../types/record.types";
import EmptyPlaceholder from "@/shared/components/empty-placeholder";

/**
 * Renders the pet records page with a timeline of health records.
 * @returns The pet records page.
 */
export const PetRecordsPage = () => {
  const { petId } = useParams() as { petId: string };
  const [recordType, setRecordType] = useState<RecordType | undefined>();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const {
    data: records,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useRecords({
    petId,
    limit: 3,
    type: recordType,
    search: debouncedSearch || undefined,
  });

  const recordsList =
    records?.pages.flatMap((page) => page.data?.records ?? []) ?? [];


  return (
    <div className="flex w-full max-w-6xl flex-col gap-5 p-4 sm:p-6">
      {isModalOpen && (
        <RecordFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <RecordHeader
        setIsModalOpen={setIsModalOpen}
        recordType={recordType}
        setRecordType={setRecordType}
        search={search}
        setSearch={setSearch}
      />

      {/* Timeline */}
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          Loading records...
        </div>
      ) : recordsList.length === 0 ? (
        <EmptyPlaceholder
          title={search.trim() ? "No matching records found" : "No health records yet"}
          description={
            search.trim()
              ? "Try another search term or change the record type filter."
              : "There are no health records to display right now."
          }
        />
      ) : (
        <div className="flex flex-col">
          {recordsList.map((record) => (
            <TimelineItem key={record._id} record={record} />
          ))}
        </div>
      )}
      {hasNextPage && (
        <div className="flex items-center">
          <div className="border-t h-px border-neutral-200 flex-1" />
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded-full items-center inline-flex gap-2 py-1.5 hover:cursor-pointer text-accent px-4 hover:bg-neutral-200 font-semibold mx-2 tracking-tight"
          >
            Show more
            <IconChevronDown size={16} />
          </button>
          <div className="border-t h-px border-neutral-200 flex-1" />
        </div>
      )}
    </div>
  );
};
