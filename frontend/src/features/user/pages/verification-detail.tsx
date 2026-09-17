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

  const { mutate: verify, isPending } = useVerify(verificationId || "");
  const { mutate: reject, isPending: isRejecting } = useReject(
    data?.data?.user._id || "",
  );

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
              onReject={() => reject()}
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
    </div>
  );
};
