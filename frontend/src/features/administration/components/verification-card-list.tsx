import {
  IconStethoscope,
  IconBuilding,
  IconAlertCircle,
  IconMail,
  IconThumbDown,
  IconThumbUp,
} from "@tabler/icons-react";
import type { PendingAccount } from "../pages/admin-verification";

interface VerificationCardListProps {
  account: PendingAccount;
  onView: () => void;
}

/**
 * Card component that displays information about a pending account verification in a list layout, including the account's name, email, role, organization or LGU office, and submission date. It also provides buttons for approving or rejecting the account.
 * @param param0 the props for the VerificationCardList component, including the pending account details and a callback function for viewing the account.
 * @returns the rendered VerificationCardList component.
 */
export const VerificationCardList = ({
  account,
  onView,
}: VerificationCardListProps) => {
  const isVet = account.role === "vet";

  return (
    <div
      className="flex items-center gap-3 border border-neutral-200 rounded-md p-3"
      onClick={onView}
    >
      {/* Left section: role icon + basic info */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-off-white text-zinc-700">
            {isVet ? <IconStethoscope size={20} /> : <IconBuilding size={20} />}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold">{account.name}</h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-amber-700">
              <IconAlertCircle size={14} />
              Pending
            </span>
          </div>
          <p className="text-sm text-zinc-500">
            {isVet ? account.organization : account.lguOffice}
          </p>
          <span className="mt-0.5 inline-flex items-center gap-1 text-sm text-zinc-400">
            <IconMail size={14} />
            {account.email}
          </span>
        </div>
      </div>

      {/* Right section: actions */}
      <div className="flex items-center gap-2">
        <button
          className="rounded-md p-1 text-red-800 transition-colors hover:bg-off-white"
          title="Reject"
          onClick={(e) => {
            e.stopPropagation();
            // optional: direct reject action
          }}
        >
          <IconThumbDown size={20} />
        </button>
        <button
          className="rounded-md p-1 text-emerald-800 transition-colors hover:bg-off-white"
          title="Approve"
          onClick={(e) => {
            e.stopPropagation();
            // optional: direct approve action
          }}
        >
          <IconThumbUp size={20} />
        </button>
      </div>
    </div>
  );
};
