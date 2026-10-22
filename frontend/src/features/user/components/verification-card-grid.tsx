import { IconChevronRight, IconFileDescription } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { userImages } from "@/shared/constants/user-images";
import type { UnverifiedUser } from "../types/user.types";

interface VerificationCardGridProps {
  details: UnverifiedUser;
}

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
  const userImage = userImages[Math.floor(Math.random() * userImages.length)];

  return (
    <Link
      to={details._id}
      aria-label={`Review application from ${fullName}`}
      className="group flex flex-col overflow-hidden rounded-xl border-2 border-neutral-300 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
    >
      {/* Visual Header */}
      <div className="relative h-32 bg-accent">
        <img
          src="/verification_bg.png"
          alt=""
          className="
            absolute inset-0
            h-full w-full
            object-cover
            transition-transform duration-200 ease-out
            group-hover:scale-[1.03]
          "
        />
      </div>

      <article className="flex flex-1 flex-col p-4">
        {/* Applicant */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200">
              <img
                src={userImage}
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
