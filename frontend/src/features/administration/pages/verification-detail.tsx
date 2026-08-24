import { useState } from "react";
import {
  IconAt,
  IconBuildingHospital,
  IconCheck,
  IconDownload,
  IconId,
  IconMapPin,
  IconUser,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";
import { Document, Page, pdfjs } from "react-pdf";
import { DetailRow } from "../components/detail-row";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

/**
 * VerificationDetailPage component displays the full details of a pending account verification.
 * @returns the rendered VerificationDetailPage component.
 */
export const VerificationDetailPage = () => {
  const [scale, setScale] = useState(0.74);

  const zoomIn = () => {
    setScale((current) => Math.min(current + 0.1, 2));
  };

  const zoomOut = () => {
    setScale((current) => Math.max(current - 0.1, 0.1));
  };

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        <div className="grid overflow-hidden rounded-md border border-neutral-200 bg-white lg:grid-cols-[380px_1fr]">
          {/* Left panel */}
          <aside className="flex flex-col border-b border-neutral-200 lg:border-b-0 lg:border-r">
            {/* Applicant */}
            <div className="border-b border-neutral-100 p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saturated-accent text-accent">
                    <IconUser size={19} aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <h1 className="mt-0.5 line-clamp-1 font-semibold text-zinc-900">
                      Juan Dela Cruz
                    </h1>

                    <p className="mt-0.5 text-xs text-zinc-500">Veterinarian</p>
                  </div>
                </div>

                <span className="shrink-0 rounded-md bg-saturated-accent px-2 py-1 text-xs font-medium text-accent">
                  New
                </span>
              </div>
            </div>

            {/* Application details */}
            <div className="p-4">
              <div className="mb-3 flex items-center gap-2">
                <h2 className="font-bold text-zinc-900">Application Details</h2>
              </div>

              <div className="space-y-4">
                <DetailRow
                  icon={<IconUser size={15} />}
                  label="Full Name"
                  value="Juan Dela Cruz"
                />

                <DetailRow
                  icon={<IconAt size={15} />}
                  label="Email"
                  value="juan.delacruz@email.com"
                />

                <DetailRow
                  icon={<IconMapPin size={15} />}
                  label="Location"
                  value="Quezon City"
                />

                <DetailRow
                  icon={<IconBuildingHospital size={15} />}
                  label="Clinic Name"
                  value="Happy Paws Veterinary Clinic"
                />

                <DetailRow
                  icon={<IconId size={15} />}
                  label="License No."
                  value="PRC-1234567"
                />

                <DetailRow
                  icon={<IconCheck size={15} />}
                  label="Verification"
                  value="Pending"
                />
              </div>
            </div>

            {/* Note */}
            <div className="flex-1 p-4">
              <div className="mb-3 flex items-center gap-2">
                <h2 className="font-semibold text-zinc-900">Add Note</h2>
              </div>

              <div className="relative">
                <textarea
                  maxLength={250}
                  placeholder="Add internal notes about this application..."
                  className="h-28 w-full resize-none rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-accent focus:ring-1 focus:ring-accent"
                />

                <span className="absolute bottom-2 right-3 text-xs text-zinc-400">
                  0/250
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 border-t border-neutral-100 p-4">
              <button
                type="button"
                className="flex h-9 flex-1 items-center justify-center rounded-md px-3 font-medium text-zinc-500 transition-colors hover:bg-neutral-50 hover:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
              >
                Cancel
              </button>

              <button
                type="button"
                className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-red-500 px-3 font-medium text-white transition-colors hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
              >
                <IconX size={16} aria-hidden="true" />
                Reject
              </button>

              <button
                type="button"
                className="flex h-9 flex-[1.3] items-center justify-center gap-1.5 rounded-md bg-accent px-3 font-medium text-white transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
              >
                <IconCheck size={16} aria-hidden="true" />
                Approve
              </button>
            </div>
          </aside>

          {/* Right panel */}
          <main className="flex min-h-170 flex-col bg-neutral-50">
            {/* Document header */}
            <header className="flex items-center justify-between gap-4 border-b border-neutral-100 bg-white px-4 py-3">
              <div className="min-w-0">
                <h2 className="line-clamp-1 font-semibold text-zinc-900">
                  Veterinary License.pdf
                </h2>

                <p className="mt-0.5 text-xs text-zinc-500">
                  Submitted Jun 24, 2026 · 1.2 MB
                </p>
              </div>

              <button
                type="button"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-neutral-200 px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
              >
                <IconDownload size={16} aria-hidden="true" />
                Download
              </button>
            </header>

            {/* Document viewer */}
            <div className="flex flex-1 items-center justify-center overflow-hidden p-5">
              <div className="relative h-full max-h-152.5 w-full max-w-107.5 overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-neutral-200">
                {/* PDF scroll area */}
                <div className="h-full w-full overflow-auto">
                  <div className="flex min-h-full w-max min-w-full justify-center p-4">
                    <Document file="https://pdfobject.com/pdf/sample.pdf">
                      <Page
                        pageNumber={1}
                        scale={scale}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </Document>
                  </div>
                </div>

                {/* Viewer controls */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-md border border-neutral-200 bg-white p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={scale <= 0.1}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-neutral-100 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Zoom out"
                  >
                    <IconZoomOut size={16} />
                  </button>

                  <span className="min-w-12 px-2 text-center text-xs font-medium text-zinc-500">
                    {Math.round(scale * 100)}%
                  </span>

                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={scale >= 2}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-neutral-100 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Zoom in"
                  >
                    <IconZoomIn size={16} />
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
