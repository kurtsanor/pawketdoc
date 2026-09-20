import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

/**
 * A pagination component that renders page navigation controls and displays the current range of items being shown.
 * @param param0 the props for the Pagination component, including currentPage, totalPages, totalItems, pageSize, and onPageChange callback function.
 * @returns the rendered Pagination component.
 */
export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="mt-4 flex items-center justify-end gap-5">
      <p className="text-base text-zinc-500 text-sm">
        Showing {startItem} to {endItem} of {totalItems} users
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="rounded-full bg-neutral-100 hover:cursor-pointer p-1.5 text-base transition-colors hover:bg-neutral-200 disabled:opacity-50"
          aria-label="Previous page"
        >
          <IconChevronLeft size={20} stroke={2.5} />
        </button>
        <span className="text-sm text-zinc-600">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="rounded-full bg-neutral-100 hover:cursor-pointer p-1.5 text-base transition-colors hover:bg-neutral-200 disabled:opacity-50"
          aria-label="Next page"
        >
          <IconChevronRight size={20} stroke={2.5} />
        </button>
      </div>
    </div>
  );
};
