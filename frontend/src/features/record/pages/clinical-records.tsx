import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { ClinicalRecordHeader } from "../components/clinical-record-header";
import { ClinicalTimelineItem } from "../components/clinical-timeline-item";
import { useAllRecords } from "../hooks/useAllRecords";
import type { RecordType } from "../types/record.types";
import { RecordFormModal } from "../components/modals/record-form-modal";

export const ClinicalRecords = () => {
  const [recordType, setRecordType] = useState<RecordType | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const {
    data,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useAllRecords({
    limit: 3,
    type: recordType,
    search: search.trim() || undefined,
  });

  const records = data?.pages.flatMap((page) => page.data?.records ?? []) ?? [];

  return (
    <div className="flex w-full justify-center">
      <div className="flex w-full max-w-6xl flex-col gap-5 p-4 sm:p-6">
        {isModalOpen && (
          <RecordFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        )}

        <ClinicalRecordHeader
          setIsModalOpen={setIsModalOpen}
          recordType={recordType}
          setRecordType={setRecordType}
          search={search}
          setSearch={setSearch}
        />

        {isLoading ? (
          <div className="rounded-md border border-neutral-200 p-10 text-center text-sm text-zinc-500">
            Loading clinical records...
          </div>
        ) : records.length === 0 ? (
          <div className="rounded-md border border-neutral-200 p-10 text-center text-sm text-zinc-400">
            No clinical records found.
          </div>
        ) : (
          <div className="flex flex-col">
            {records.map((record) => (
              <ClinicalTimelineItem key={record._id} record={record} />
            ))}
          </div>
        )}

        {hasNextPage && (
          <div className="flex items-center">
            <div className="h-px flex-1 border-t border-neutral-200" />
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="mx-2 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-semibold tracking-tight text-accent hover:cursor-pointer hover:bg-neutral-200"
            >
              Show more <IconChevronDown size={16} />
            </button>
            <div className="h-px flex-1 border-t border-neutral-200" />
          </div>
        )}
      </div>
    </div>
  );
};
