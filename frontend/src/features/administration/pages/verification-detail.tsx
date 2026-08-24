import {
  IconAt,
  IconBuildingHospital,
  IconCheck,
  IconDownload,
  IconFileDescription,
  IconId,
  IconMapPin,
  IconNotes,
  IconUser,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";

export const VerificationDetailPage = () => {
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
              <div className="mb-4 flex items-center gap-2">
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
          <main className="flex min-h-[680px] flex-col bg-neutral-50">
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
              <div className="relative h-full max-h-[610px] w-full max-w-[430px] overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-neutral-200">
                <div className="h-full overflow-hidden p-10 text-zinc-900">
                  <div className="border-b border-neutral-400 pb-2">
                    <p className="text-lg font-semibold">Veterinary License</p>

                    <p className="text-xs text-zinc-500">
                      Professional Regulation Commission
                    </p>
                  </div>

                  <div className="mt-8 space-y-4 text-xs leading-5 text-zinc-700">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium text-zinc-900">
                          Juan Dela Cruz
                        </p>

                        <p className="text-zinc-500">Veterinarian</p>
                      </div>

                      <div className="text-right">
                        <p>License No.</p>
                        <p className="font-medium text-zinc-900">PRC-1234567</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-zinc-500">Clinic</p>
                      <p className="font-medium text-zinc-900">
                        Happy Paws Veterinary Clinic
                      </p>
                    </div>

                    <div>
                      <p className="text-zinc-500">Location</p>
                      <p className="font-medium text-zinc-900">Quezon City</p>
                    </div>

                    <div className="pt-4">
                      <p className="font-medium text-zinc-900">
                        Professional License
                      </p>

                      <p className="mt-2">
                        This document certifies that the individual identified
                        above is registered as a veterinary professional.
                      </p>
                    </div>

                    <div className="pt-8">
                      <p className="font-medium text-zinc-900">
                        Verification Required
                      </p>

                      <p className="text-zinc-500">
                        Review the submitted information and document before
                        approving this application.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Viewer controls */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-md border border-neutral-200 bg-white p-1 shadow-sm">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-neutral-100 hover:text-zinc-900"
                    aria-label="Zoom out"
                  >
                    <IconZoomOut size={16} />
                  </button>

                  <span className="px-2 text-xs font-medium text-zinc-500">
                    74%
                  </span>

                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-neutral-100 hover:text-zinc-900"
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

interface DetailRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const DetailRow = ({ icon, label, value }: DetailRowProps) => {
  return (
    <div className="grid grid-cols-[130px_1fr] items-center gap-3">
      <div className="flex min-w-0 items-center gap-2 text-zinc-400">
        <span className="shrink-0">{icon}</span>

        <span className="truncate text-sm">{label}</span>
      </div>

      <p className="truncate text-right text-sm font-semibold text-zinc-900">
        {value}
      </p>
    </div>
  );
};
