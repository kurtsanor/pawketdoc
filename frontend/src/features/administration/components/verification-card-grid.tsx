import { IconChevronRight, IconFileDescription } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import type { UnverifiedUser } from "../types/administration.types";

interface VerificationCardGridProps {
  details: UnverifiedUser;
}

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

/**
 * Card component that displays a pending account verification in a grid layout.
 * @param param0 the props for the VerificationCardGrid component, including the pending account details.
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

  const fullName = `${details.firstName} ${details.lastName}`;

  return (
    <Link
      to={details._id}
      aria-label={`Review application from ${fullName}`}
      className="group flex flex-col rounded-md"
    >
      {/* Visual Header */}
      <div className="relative h-32 rounded-md bg-accent">
        <img
          src="/verification_bg.png"
          alt=""
          className="
            absolute inset-0
            h-full w-full
            object-cover
            rounded-md
            transition-transform duration-150 ease-out
            group-hover:translate-x-1 group-hover:-translate-y-1
          "
        />
      </div>

      <article className="py-2">
        {/* Applicant */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
                alt={fullName}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <h2 className="line-clamp-1 text-lg font-semibold leading-none text-zinc-900">
                {fullName}
              </h2>

              <p className="mt-1 text-sm text-zinc-500 lowercase first-letter:uppercase">
                {details.role}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold">
            New
          </span>
        </div>

        {/* Details */}
        <div className="mt-3 grid grid-cols-2 gap-x-5">
          <div className="min-w-0">
            <p className="text-xs text-zinc-400">Organization</p>

            <p className="mt-0.5 line-clamp-1 text-sm font-medium text-zinc-700">
              {organizationName}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-zinc-400">Registered</p>

            <p className="mt-0.5 text-sm font-medium text-zinc-700">
              {new Date(details.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Review */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <IconFileDescription size={16} aria-hidden="true" />

            <span>
              {documentCount} document
              {documentCount === 1 ? "" : "s"} submitted
            </span>
          </div>

          <span className="flex items-center gap-1 text-sm font-medium text-accent">
            Review
            <IconChevronRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    </Link>
  );
};
