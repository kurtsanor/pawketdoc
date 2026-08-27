import {
  IconChevronRight,
  IconFileDescription,
  IconUser,
} from "@tabler/icons-react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { PendingAccount } from "../pages/admin-verification";
import { Link } from "react-router-dom";
import type { UnverifiedUser } from "../types/administration.types";

interface VerificationCardGridProps {
  details: UnverifiedUser;
}

/**
 * Card component that displays a pending account verification in a grid layout.
 * @param param0 the props for the VerificationCardGrid component, including the pending account and a callback function for handling the view action.
 * @returns the rendered VerificationCardGrid component.
 */
export const VerificationCardGrid = ({
  details,
}: VerificationCardGridProps) => {
  const documentCount = 1;
  const isVet = details.role === "VETERINARIAN";
  const organizationName = isVet
    ? details.clinicName
    : details.clinicName || "N/A";

  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
    }
  };

  const handleViewClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
  };

  return (
    <Link
      to={"1"}
      aria-label={`Review application from ${details.firstName} ${details.lastName}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-md
                 border border-neutral-200 bg-white hover:shadow-sm"
    >
      <div className="p-4">
        {/* Top row */}
        <div className="grid grid-cols-[2fr_1fr] gap-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-saturated-accent text-accent">
              {isVet ? (
                <IconUser size={19} aria-hidden="true" />
              ) : (
                <IconUser size={19} aria-hidden="true" />
              )}
            </div>

            <div>
              <p className="text-xs text-zinc-500">{"Name"}</p>

              <h2 className="mt-0.5 line-clamp-1 font-semibold text-zinc-900">
                {details.firstName} {details.lastName}
              </h2>
            </div>
          </div>

          <section>
            <p className="text-xs text-zinc-500 line-clamp-1">Registered</p>

            <h2 className="mt-0.5 line-clamp-1 font-semibold text-zinc-900">
              {new Date(details.createdAt).toLocaleDateString()}
            </h2>
          </section>

          {/* Organization */}
          <section>
            <p className="text-xs text-zinc-500 line-clamp-1">Organization</p>

            <h2 className="mt-0.5 line-clamp-1 font-semibold text-zinc-900">
              {organizationName}
            </h2>
          </section>
        </div>

        {/* Document summary */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <IconFileDescription size={15} aria-hidden="true" />

            <span>
              {documentCount} document
              {documentCount === 1 ? "" : "s"} submitted
            </span>
          </div>

          <span className="text-xs font-medium text-zinc-400">
            Needs review
          </span>
        </div>

        {/* Simple progress bar */}
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100"
          aria-hidden="true"
        >
          <div className="h-full w-1/3 rounded-full bg-accent" />
        </div>
      </div>

      {/* Action */}
      <div className="flex items-center justify-end border-t border-neutral-100 px-4 py-3">
        <button
          type="button"
          onClick={handleViewClick}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1
                     text-sm font-medium text-teal-700 transition-colors
                     hover:bg-teal-50 hover:text-teal-800 focus:outline-none
                     focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
        >
          Review
          <IconChevronRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </Link>
  );
};
