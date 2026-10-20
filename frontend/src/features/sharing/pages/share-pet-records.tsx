import { TimelineItem } from "@/features/record/components/timeline-item";
import { useParams } from "react-router-dom";
import { useSharedRecords } from "../hooks/useSharedRecords";
import { IconChevronDown } from "@tabler/icons-react";
import EmptyPlaceholder from "@/shared/components/empty-placeholder";

export const SharedPetRecordsPage = () => {
  const { token } = useParams<{ token: string }>();
  const {
    data: records,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useSharedRecords(token!, { limit: 3 });

  const recordsList =
    records?.pages.flatMap(
      (page) => page.data?.paginatedRecords?.records ?? [],
    ) ?? [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">Loading...</div>
    );
  }

  return (
    <div className="min-w-0 flex flex-col gap-3">
      {recordsList.length === 0 ? (
        <EmptyPlaceholder
          title="No health records yet"
          description="There are no health records to display right now."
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
