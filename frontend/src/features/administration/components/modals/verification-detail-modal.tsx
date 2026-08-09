import {
  IconX,
  IconStethoscope,
  IconBuilding,
  IconCheck,
  IconThumbDown,
  IconThumbUp,
} from "@tabler/icons-react";

interface VerificationDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: {
    id: string;
    name: string;
    email: string;
    role: "vet" | "lgu";
    organization?: string;
    licenseNumber?: string;
    lguOffice?: string;
    submittedOn: string;
    documents: string[];
  };
}

export const VerificationDetailModal = ({
  isOpen,
  onClose,
  account,
}: VerificationDetailModalProps) => {
  const formatDisplayDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (!isOpen || !account) return null;

  const isVet = account.role === "vet";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl rounded-md bg-white shadow-xl max-h-[90vh] overflow-auto animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">Application Details</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          >
            <IconX size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Sidebar */}
          <div className="border-b border-neutral-200 p-6 md:border-b-0 md:border-r md:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg text-zinc-700">
                {isVet ? (
                  <IconStethoscope size={28} />
                ) : (
                  <IconBuilding size={28} />
                )}
              </div>
              <div>
                <p className="font-semibold">
                  {isVet ? "Veterinarian" : "LGU Officer"}
                </p>
                <p className="text-sm text-zinc-500">
                  {isVet ? account.organization : account.lguOffice}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div>
                <p className="text-sm text-zinc-400">Email</p>
                <p className="mt-0.5">{account.email}</p>
              </div>

              {isVet && account.licenseNumber && (
                <div>
                  <p className="text-sm text-zinc-400">PRC License</p>
                  <p className="mt-0.5">{account.licenseNumber}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-zinc-400">Submitted On</p>
                <p className="mt-0.5 text-zinc-700">
                  {formatDisplayDate(account.submittedOn)}
                </p>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex flex-col p-4 md:col-span-2 flex-1">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-zinc-900">
                {account.name}
              </h3>
              <p className="text-sm text-zinc-500">
                {isVet ? account.organization : account.lguOffice}
              </p>
              <div className="mt-4">
                <h4 className="mb-2 text-sm font-semibold">
                  Submitted documents
                </h4>
                <ul className="space-y-1 text-sm">
                  {account.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-2 text-emerald-700"
                    >
                      <IconCheck size={14} />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={onClose}
                className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button
                className="rounded-md p-2 text-red-800 transition-colors hover:bg-off-white"
                title="Reject"
              >
                <IconThumbDown size={20} />
              </button>
              <button
                className="rounded-md p-2 text-emerald-800 transition-colors hover:bg-off-white"
                title="Approve"
              >
                <IconThumbUp size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
