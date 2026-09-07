import type { UnverifiedUser } from "../types/administration.types";

interface VerificationApplicantProps {
  user: UnverifiedUser;
}

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

/**
 * A component that displays the applicant's name, role, and a "New" badge for a pending account verification.
 * @param param0 the props for the VerificationApplicant component, including the details of the pending account verification.
 * @returns the rendered VerificationApplicant component.
 */
export const VerificationApplicant = ({ user }: VerificationApplicantProps) => {
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="border-b border-neutral-100 p-4">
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
            <h1 className="line-clamp-1 text-lg font-semibold leading-tight">
              {fullName}
            </h1>

            <p className="text-zinc-500 lowercase first-letter:uppercase leading-tight">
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
