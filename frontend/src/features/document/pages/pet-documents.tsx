import { Header } from "@/shared/components/header";
import {
  IconPlus,
  IconFilter,
  IconFile,
  IconFileTypePdf,
  IconPhoto,
  IconDotsVertical,
} from "@tabler/icons-react";
import { useState } from "react";
import { DocumentFormModal } from "../components/document-form-modal";
import { useDocuments } from "../hooks/useDocuments";
import { useParams } from "react-router-dom";
import { formatDate } from "@/utils/dateFormatter";

type FileType =
  | "vaccination_certificate"
  | "lab_result"
  | "prescription"
  | "other";

interface Document {
  id: string;
  fileType: FileType;
  fileUrl: string;
  fileName: string;
  uploadedAt: string;
  uploadedBy: string;
  fileSize: string;
  fileFormat: "pdf" | "image" | "other";
}

const fileTypeConfig: Record<
  FileType,
  {
    label: string;
    color: string;
    bg: string;
  }
> = {
  vaccination_certificate: {
    label: "Vaccination Certificate",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
  },
  lab_result: {
    label: "Lab Result",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
  },
  prescription: {
    label: "Prescription",
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
  },
  other: {
    label: "Other",
    color: "text-zinc-700",
    bg: "bg-zinc-50 border-zinc-200",
  },
};

export const PetDocumentsPage = () => {
  const { petId } = useParams<{ petId: string }>();
  const { data: documents, isLoading } = useDocuments(petId!);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col w-full max-w-6xl gap-5 p-8">
      {isUploadModalOpen && (
        <DocumentFormModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />
      )}
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <Header title="Documents" subtitle="All documents for Mikado" />
        <div className="flex gap-2">
          <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
            <IconFilter size={20} />
            Filter
          </button>
          <button
            onClick={() => setIsUploadModalOpen((prev) => !prev)}
            className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors"
          >
            <IconPlus size={20} />
            Upload Document
          </button>
        </div>
      </div>

      {/* Documents Grid */}
      {documents?.data?.length === 0 ? (
        <div className="border border-neutral-200 rounded-md p-10 text-center text-zinc-400 text-sm">
          No documents found. Upload the first document for Mikado.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {documents?.data?.map((doc) => {
            return (
              <div
                key={doc._id}
                className="group flex flex-col border-neutral-200 rounded-md"
              >
                {/* Document Preview Canvas with Offset Hover Effect */}
                <div className="relative h-48 rounded-md rounded-b-none bg-accent">
                  <div className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden rounded-md rounded-b-none border border-neutral-200 bg-zinc-50 p-3 transition-transform duration-150 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
                    {/* Top Bar */}
                    <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between">
                      <button
                        className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-200/50 hover:text-zinc-600"
                        title="Options"
                      >
                        <IconDotsVertical size={18} />
                      </button>
                    </div>

                    {/* File Illustration */}
                    <img
                      src={"/jpg_illustration.png"}
                      alt={`${doc.format} illustration`}
                      className="h-32 w-32 object-contain"
                    />
                  </div>
                </div>

                {/* Info Content Section */}
                <article className="py-2.5 flex flex-col items-start gap-1">
                  <h2
                    className="text-lg font-semibold leading-snug text-zinc-800 truncate w-full"
                    title={doc.fileName}
                  >
                    {doc.fileName}
                  </h2>
                  <p className="text-zinc-500 text-sm leading-none mb-1">
                    {formatDate(doc.createdAt)}
                  </p>
                  <p className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 font-semibold text-sm">
                    {doc.format}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
