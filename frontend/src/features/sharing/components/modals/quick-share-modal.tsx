import {
  IconArrowLeft,
  IconCheck,
  IconCopy,
  IconLink,
} from "@tabler/icons-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { useGenerateShareable } from "../../hooks/useGenerateShareable";
import { useParams } from "react-router-dom";

interface QuickShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuickShareModal = ({ isOpen, onClose }: QuickShareModalProps) => {
  const { petId } = useParams<{ petId: string }>();
  const {
    mutateAsync: generateShareableLink,
    isPending,
    isError,
  } = useGenerateShareable();
  const [copied, setCopied] = useState(false);
  const [shareableUrl, setShareableUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && petId) {
      generateShareableLink(petId)
        .then((response) => {
          const token = response.data?.token;
          if (!token) return;

          const frontendUrl = (
            import.meta.env.VITE_FRONTEND_URL || window.location.origin
          ).replace(/\/+$/, "");
          setShareableUrl(`${frontendUrl}/share/${token}`);
        })
        .catch(() => undefined);
    }
  }, [generateShareableLink, isOpen, petId]);

  if (!isOpen) return null;

  if (isPending || !shareableUrl) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-md shadow-2xl w-full max-w-sm overflow-hidden p-4 animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-5">
          <p className="text-center text-zinc-500">
            {isError
              ? "Unable to generate a shareable link."
              : "Generating shareable link..."}
          </p>
        </div>
      </div>
    );
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link: ", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className="bg-white rounded-md shadow-2xl w-full max-w-sm overflow-hidden p-4 animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex flex-col items-center text-center pt-1">
          <button
            onClick={onClose}
            className="absolute left-0 top-0 text-zinc-600 hover:text-zinc-900 rounded-lg p-1 transition-colors"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="font-semibold text-zinc-900 text-lg sm:text-2xl">
            Share via QR code
          </h3>
          <p className="text-sm sm:text-base text-zinc-500 max-w-65 mt-1">
            Here is your unique QR code that will direct people to your pet's
            record when scanned.
          </p>
        </div>

        {/* Modal Body / QR Box */}
        <div className="w-full flex items-center justify-center border-2 border-dashed border-zinc-200 rounded-md p-8 bg-white">
          <div className="bg-white p-3 rounded-md border-2 border-accent shadow-md flex items-center justify-center">
            <QRCodeSVG
              value={shareableUrl}
              size={200}
              bgColor={"#ffffff"}
              fgColor={"#18181b"}
              level={"M"} // Error correction level: L, M, Q, H
            />
          </div>
        </div>

        {/* OR Divider */}
        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-zinc-200"></div>
          <span className="absolute bg-white px-3 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
            OR
          </span>
        </div>

        {/* Link Input Bar */}
        <div className="flex items-center justify-between bg-zinc-100/80 rounded-md px-3.5 py-2.5 text-zinc-700">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <IconLink size={18} className="text-zinc-500 shrink-0" />
            <span className="text-sm sm:text-base font-medium truncate select-all">
              {shareableUrl.replace(/^https?:\/\//, "")}
            </span>
          </div>

          <button
            onClick={handleCopyLink}
            className="text-zinc-500 hover:text-zinc-900 p-1 rounded-md transition-colors shrink-0 ml-2"
            title="Copy link"
          >
            {copied ? (
              <IconCheck size={18} className="text-emerald-600" />
            ) : (
              <IconCopy size={18} />
            )}
          </button>
        </div>

        <div className="text-center text-zinc-500">
          <p className="mt-0.5 text-sm font-medium">
            This link is only valid for 15 minutes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuickShareModal;
