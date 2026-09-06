import { IconDownload } from "@tabler/icons-react";
import type { UnverifiedUser } from "../types/administration.types";

interface AttachmentHeaderProps {
  user: UnverifiedUser;
  attachment: {
    publicId: string;
    fileName: string;
    mimeType: string;
    resourceType: string;
    format: string;
  };
}

/**
 * The AttachmentHeader component displays the header for an attachment, including the file name, submission date, file size, and a download button.
 * @param param0 the props for the AttachmentHeader component, including the user and attachment details.
 * @returns the rendered AttachmentHeader component.
 */
export const AttachmentHeader = ({
  user,
  attachment,
}: AttachmentHeaderProps) => {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-neutral-100 bg-white px-4 py-3">
      <div className="min-w-0">
        <h2 className="line-clamp-1 font-semibold text-zinc-900">
          {attachment.fileName}
        </h2>

        <p className="mt-0.5 text-xs text-zinc-500">
          Submitted {user.createdAt} · 1.2 MB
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
  );
};
