import {
  IconStethoscope,
  IconBuilding,
  IconAlertCircle,
  IconMail,
  IconCalendar,
  IconFileDescription,
  IconThumbDown,
  IconThumbUp,
} from "@tabler/icons-react";
import type { PendingAccount } from "../pages/admin-verification";
import { formatDisplayDate } from "@/utils/dateFormatter";

interface VerificationCardGridProps {
  account: PendingAccount;
  onView: () => void;
}

/**
 * Card component that displays information about a pending account verification in a grid layout, including the account's name, email, role, organization or LGU office, submission date, and number of documents. It also provides buttons for approving or rejecting the account.
 * @param param0 the props for the VerificationCardGrid component, including the pending account details and a callback function for viewing the account.
 * @returns the rendered VerificationCardGrid component.
 */
export const VerificationCardGrid = ({
  account,
  onView,
}: VerificationCardGridProps) => {
  const isVet = account.role === "vet";

  return (
    <div
      className="flex flex-col border border-neutral-200 rounded-md overflow-hidden hover:shadow-sm hover:cursor-pointer"
      onClick={onView}
    >
      {/* Top bar with role badge */}
      <div
        className={`flex items-center justify-between px-2 py-2 bg-off-white`}
      >
        <div className="flex items-center gap-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700">
            {isVet ? <IconStethoscope size={18} /> : <IconBuilding size={18} />}
          </div>
          <span className={`text-xs font-semibold`}>
            {isVet ? "Veterinarian" : "LGU Officer"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-amber-700">
          <IconAlertCircle size={14} />
          Pending
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <h2 className="text-lg font-semibold">{account.name}</h2>
        <p className="text-sm text-zinc-500">
          {isVet ? account.organization : account.lguOffice}
        </p>

        <span className="mt-1 inline-flex items-center gap-1 text-sm text-zinc-400">
          <IconMail size={14} />
          {account.email}
        </span>

        <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
          <IconCalendar size={14} />
          Submitted: {formatDisplayDate(account.submittedOn)}
        </div>

        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
          <IconFileDescription size={14} />
          {account.documents.length} document(s)
        </div>
      </div>

      {/* Separator */}
      <div className="mx-3 border-t border-neutral-200" />

      {/* Actions */}
      <div className="flex items-center justify-end gap-2 p-2">
        <button
          className="rounded-md p-1 text-red-800 transition-colors hover:bg-off-white"
          title="Reject"
        >
          <IconThumbDown size={20} />
        </button>
        <button
          className="rounded-md p-1 text-emerald-800 transition-colors hover:bg-off-white"
          title="Approve"
        >
          <IconThumbUp size={20} />
        </button>
      </div>
    </div>
  );
};
