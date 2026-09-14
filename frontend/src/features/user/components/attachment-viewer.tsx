import { Document, Page } from "react-pdf";
import { IconZoomIn, IconZoomOut } from "@tabler/icons-react";
import { useState } from "react";

interface AttachmentViewerProps {
  attachment: {
    publicId: string;
    fileName: string;
    mimeType: string;
    resourceType: string;
    format: string;
  };
  downloadableUrl: string; // URL to download the attachment
}

/**
 * A component that displays an attachment, either as a PDF or an image, with zoom controls for PDFs.
 * @param param0 the props for the AttachmentViewer component, including the attachment object containing fileUrl, fileName, and fileType.
 * @returns the rendered AttachmentViewer component.
 */
export const AttachmentViewer = ({
  attachment,
  downloadableUrl,
}: AttachmentViewerProps) => {
  const [scale, setScale] = useState(0.74);

  const zoomIn = () => {
    setScale((current) => Math.min(current + 0.1, 2));
  };

  const zoomOut = () => {
    setScale((current) => Math.max(current - 0.1, 0.1));
  };

  const isPdf = attachment.format === "pdf";
  return (
    <div className="flex flex-1 items-center justify-center overflow-hidden p-5">
      <div className="relative h-full max-h-152.5 w-full max-w-107.5 overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-neutral-200">
        {isPdf ? (
          <>
            {/* PDF scroll area */}
            <div className="h-full w-full overflow-auto">
              <div className="flex min-h-full w-max min-w-full justify-center p-4">
                <Document file={downloadableUrl} loading="Loading document...">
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
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center overflow-auto p-4">
            <img
              src={downloadableUrl}
              alt={attachment.fileName}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
};
