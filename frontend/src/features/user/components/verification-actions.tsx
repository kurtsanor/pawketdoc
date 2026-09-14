import { IconX, IconCheck } from "@tabler/icons-react";

interface VerificationActionsProps {
  onApprove?: () => void;
  onReject?: () => void;
  onCancel?: () => void;
}

/**
 * The VerificationActions component renders the action buttons for approving or rejecting a pending account verification.
 * @param props the properties for the VerificationActions component.
 * @returns the rendered VerificationActions component.
 */
export const VerificationActions = ({
  onApprove,
  onReject,
  onCancel,
}: VerificationActionsProps) => {
  return (
    <div className="flex justify-end gap-2 border-t border-neutral-200 p-4">
      <button
        onClick={onReject}
        type="button"
        className="flex h-9 items-center justify-center gap-1.5 rounded-md px-3 font-medium text-red-error transition-colors hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
      >
        <IconX size={16} aria-hidden="true" />
        Reject
      </button>

      <button
        onClick={onApprove}
        type="button"
        className="flex h-9 items-center justify-center gap-1.5 rounded-md bg-accent px-3 font-medium text-white transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
      >
        <IconCheck size={16} aria-hidden="true" />
        Approve
      </button>
    </div>
  );
};
