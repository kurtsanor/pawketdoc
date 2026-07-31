import {
  IconPlus,
  IconFilter,
  IconFile,
  IconFileTypePdf,
  IconPhoto,
  IconDownload,
  IconEye,
  IconTrash,
} from "@tabler/icons-react";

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

const FileIcon = ({ format }: { format: Document["fileFormat"] }) => {
  if (format === "pdf")
    return <IconFileTypePdf size={32} className="text-red-400" />;
  if (format === "image")
    return <IconPhoto size={32} className="text-blue-400" />;
  return <IconFile size={32} className="text-zinc-400" />;
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const PetDocumentsPage = () => {
  const documents: Document[] = [
    {
      id: "1",
      fileType: "vaccination_certificate",
      fileUrl: "#",
      fileName: "Mikado_Rabies_Certificate_2025.pdf",
      uploadedAt: "2025-01-15",
      uploadedBy: "Dr. Maria Santos",
      fileSize: "1.2 MB",
      fileFormat: "pdf",
    },
    {
      id: "2",
      fileType: "lab_result",
      fileUrl: "#",
      fileName: "Mikado_BloodTest_March2025.pdf",
      uploadedAt: "2025-03-10",
      uploadedBy: "Dr. Maria Santos",
      fileSize: "2.4 MB",
      fileFormat: "pdf",
    },
    {
      id: "3",
      fileType: "prescription",
      fileUrl: "#",
      fileName: "Mikado_Prescription_Amoxicillin.jpg",
      uploadedAt: "2025-03-10",
      uploadedBy: "Dr. Maria Santos",
      fileSize: "0.8 MB",
      fileFormat: "image",
    },
    {
      id: "4",
      fileType: "vaccination_certificate",
      fileUrl: "#",
      fileName: "Mikado_FVRCP_Certificate_2025.pdf",
      uploadedAt: "2025-01-15",
      uploadedBy: "Dr. Juan Reyes",
      fileSize: "1.0 MB",
      fileFormat: "pdf",
    },
    {
      id: "5",
      fileType: "other",
      fileUrl: "#",
      fileName: "Mikado_AdoptionPapers.pdf",
      uploadedAt: "2023-06-01",
      uploadedBy: "Owner",
      fileSize: "3.1 MB",
      fileFormat: "pdf",
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl gap-5 p-4">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Documents</h1>
          <p className="text-zinc-500 text-lg">
            Viewing documents for{" "}
            <span className="font-medium text-zinc-700">Mikado</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
            <IconFilter size={20} />
            Filter
          </button>
          <button className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors">
            <IconPlus size={20} />
            Upload Document
          </button>
        </div>
      </div>

      {/* Documents Grid */}
      {documents.length === 0 ? (
        <div className="border border-neutral-200 rounded-md p-10 text-center text-zinc-400 text-sm">
          No documents found. Upload the first document for Mikado.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {documents.map((doc) => {
            const config = fileTypeConfig[doc.fileType];
            return (
              <div
                key={doc.id}
                className="border border-neutral-200 rounded-md p-4 flex items-center gap-4 hover:shadow-sm transition-shadow"
              >
                {/* File Icon */}
                <div className="shrink-0 w-12 h-12 bg-zinc-50 border border-zinc-200 rounded-md flex items-center justify-center">
                  <FileIcon format={doc.fileFormat} />
                </div>

                {/* File Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="font-semibold text-zinc-800 truncate">
                      {doc.fileName}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${config.bg} ${config.color} shrink-0`}
                    >
                      {config.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <span>
                      Uploaded by{" "}
                      <span className="font-medium text-zinc-600">
                        {doc.uploadedBy}
                      </span>
                    </span>
                    <span>•</span>
                    <span>{formatDate(doc.uploadedAt)}</span>
                    <span>•</span>
                    <span>{doc.fileSize}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md border border-neutral-200 text-zinc-500 hover:text-accent hover:border-accent transition-colors"
                    title="View"
                  >
                    <IconEye size={16} />
                  </a>
                  <a
                    href={doc.fileUrl}
                    download={doc.fileName}
                    className="p-2 rounded-md border border-neutral-200 text-zinc-500 hover:text-accent hover:border-accent transition-colors"
                    title="Download"
                  >
                    <IconDownload size={16} />
                  </a>
                  <button
                    className="p-2 rounded-md border border-neutral-200 text-zinc-500 hover:text-red-500 hover:border-red-300 transition-colors"
                    title="Delete"
                  >
                    <IconTrash size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
