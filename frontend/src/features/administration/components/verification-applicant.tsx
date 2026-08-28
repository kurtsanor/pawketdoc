import { IconUser } from "@tabler/icons-react";
import type { UnverifiedUser } from "../types/administration.types";

interface VerificationApplicantProps {
  user: UnverifiedUser;
}

/**
 * A component that displays the applicant's name, role, and a "New" badge for a pending account verification.
 * @param param0 the props for the VerificationApplicant component, including the details of the pending account verification.
 * @returns the rendered VerificationApplicant component.
 */
export const VerificationApplicant = ({ user }: VerificationApplicantProps) => {
  return (
    <div className="border-b border-neutral-100 p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saturated-accent text-accent">
            <IconUser size={19} aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h1 className="mt-0.5 line-clamp-1 font-semibold text-zinc-900">
              {user.firstName} {user.lastName}
            </h1>

            <p className="mt-0.5 text-xs text-zinc-500 lowercase first-letter:uppercase">
              {user.role}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-md bg-saturated-accent px-2 py-1 text-xs font-medium text-accent">
          New
        </span>
      </div>
    </div>
  );
};
