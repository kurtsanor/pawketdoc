import { useRef, useState } from "react";
import { IconArrowLeft, IconFile, IconX } from "@tabler/icons-react";
import { Button } from "@/shared/components/button";
import { useUploadDocument } from "../hooks/useUploadDocument";
import { useParams } from "react-router-dom";

interface DocumentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * A modal component that provides a form for uploading documents related to a pet's health records.
 * @param param0 the props for the component, including isOpen to control visibility and onClose to handle closing the modal.
 * @returns the JSX for the document upload modal, including file selection and upload functionality.
 */
export const DocumentFormModal = ({
  isOpen,
  onClose,
}: DocumentFormModalProps) => {
  const { mutateAsync: upload, isPending } = useUploadDocument();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { petId } = useParams<{ petId: string }>();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setSelectedFile(file);
    }
  };

  const removeFile = async () => {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
      return;
    }
    const formData = new FormData();
    formData.append("file", selectedFile);
    await upload({ petId: petId!, formData });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4">
      {/* Modal Container */}
      <div
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col gap-5 overflow-auto rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute left-0 top-0 rounded-lg p-1 text-zinc-600 transition-colors hover:text-zinc-900"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="text-lg font-semibold text-zinc-900 sm:text-2xl">
            Upload Document
          </h3>

          <p className="mt-1 max-w-sm text-sm text-zinc-500 sm:text-base">
            Add a document to your pet&apos;s health records.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex flex-col"
        >
          {/* File Upload */}
          <div className="mb-6">
            <label className="mb-1 block text-sm font-semibold">
              Document <span className="text-red-400">*</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {!selectedFile ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="group flex w-full flex-col items-center justify-center rounded-md border border-dashed border-neutral-300 bg-zinc-50 px-4 py-8 transition-colors hover:border-zinc-400 hover:bg-zinc-100"
              >
                {/* Illustration */}
                <div className="mb-3 flex h-8 w-8 items-center justify-center">
                  <img
                    src="/upload.png"
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </div>

                <span className="text-sm font-semibold text-zinc-700">
                  Choose a document
                </span>

                <span className="mt-1 text-xs text-zinc-400">
                  Click to browse for a file
                </span>

                <span className="mt-3 text-[11px] font-medium text-zinc-400">
                  PDF, JPG, JPEG, PNG
                </span>
              </button>
            ) : (
              /* Selected File */
              <div className="flex items-center justify-between rounded-md border border-neutral-200 bg-zinc-50 px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-neutral-200">
                    <IconFile size={21} className="text-zinc-500" />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="truncate text-sm font-semibold text-zinc-800"
                      title={selectedFile.name}
                    >
                      {selectedFile.name}
                    </p>

                    <p className="mt-0.5 text-xs text-zinc-400">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  className="ml-3 shrink-0 rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-500"
                  title="Remove file"
                >
                  <IconX size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              disabled={isPending}
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Cancel
            </button>

            <Button isLoading={isPending} type="submit" onClick={handleSubmit}>
              Upload
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
