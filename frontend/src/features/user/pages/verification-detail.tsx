import { useState } from "react";
import { pdfjs } from "react-pdf";
import { useParams } from "react-router-dom";
import { useRegistrationDetails } from "../hooks/useRegistrationDetails";
import { AttachmentViewer } from "../components/attachment-viewer";
import { VerificationDetails } from "../components/verification-details";
import { VerificationApplicant } from "../components/verification-applicant";
import { VerificationActions } from "../components/verification-actions";
import { AttachmentHeader } from "../components/attachment-header";
import { useVerify } from "../hooks/useVerify";
import { useReject } from "../hooks/useReject";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

/**
 * VerificationDetailPage component displays the full details of a pending account verification.
 * @returns the rendered VerificationDetailPage component.
 */
export const VerificationDetailPage = () => {
  const { verificationId } = useParams<{ verificationId: string }>();
  const { data, isLoading } = useRegistrationDetails(verificationId || "");
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  const { mutate: verify } = useVerify(verificationId || "");
  const { mutate: reject, isPending: isRejecting } = useReject(
    data?.data?.user._id || "",
  );

  const handleReject = () => {
    const reason = rejectionReason.trim();

    if (!reason) {
      return;
    }

    reject(reason, {
      onSuccess: () => {
        setIsRejectModalOpen(false);
        setRejectionReason("");
      },
    });
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <div className="grid overflow-hidden rounded-md border-neutral-200 bg-white lg:grid-cols-[380px_1fr]">
          {/* Left panel */}
          <aside className="flex flex-col border-b border-neutral-200 lg:border-b-0 lg:border-r">
            {/* Applicant */}
            <VerificationApplicant user={data?.data?.user!} />
            <div className="mb-4" />
            {/* Application details */}
            <VerificationDetails user={data?.data?.user!} />
            {/* Actions */}
            <VerificationActions
              onApprove={() => verify()}
              onReject={() => setIsRejectModalOpen(true)}
              onCancel={() => {}}
            />
          </aside>

          {/* Right panel */}
          <main className="flex min-h-170 flex-col bg-neutral-50">
            {/* Document header */}
            <AttachmentHeader
              user={data?.data?.user!}
              attachment={data?.data?.attachments[0]!}
            />
            {/* Document viewer */}
            <AttachmentViewer
              attachment={data?.data?.attachments[0]!}
              downloadableUrl={data?.data?.downloadableUrl!}
            />
          </main>
        </div>
      </div>

      {isRejectModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reject-user-title"
        >
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 id="reject-user-title" className="text-lg font-semibold text-neutral-900">
              Reject Account Verification
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Please provide a reason for rejecting this registration. The reason will be sent to the applicant by email.
            </p>

            <textarea
              value={rejectionReason}
              onChange={(event) => setRejectionReason(event.target.value)}
              placeholder="Enter the reason for rejection..."
              rows={5}
              autoFocus
              className="mt-4 w-full resize-none rounded-md border border-neutral-300 p-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsRejectModalOpen(false);
                  setRejectionReason("");
                }}
                disabled={isRejecting}
                className="rounded-md bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReject}
                disabled={!rejectionReason.trim() || isRejecting}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isRejecting ? "Rejecting..." : "Reject Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
