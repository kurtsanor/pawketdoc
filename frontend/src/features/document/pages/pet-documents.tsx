import { Header } from "@/shared/components/header";
import { IconPlus, IconFilter, IconDotsVertical } from "@tabler/icons-react";
import { useState } from "react";
import { DocumentFormModal } from "../components/document-form-modal";
import { useDocuments } from "../hooks/useDocuments";
import { useParams } from "react-router-dom";
import { formatDate } from "@/utils/dateFormatter";
import { toast } from "react-hot-toast";
import { getDocumentById } from "../api/get-document";
import EmptyPlaceholder from "@/shared/components/empty-placeholder";

export const PetDocumentsPage = () => {
  const { petId } = useParams<{ petId: string }>();
  const { data: documents, isLoading } = useDocuments(petId!);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col w-full max-w-6xl gap-5 p-6">
      {isUploadModalOpen && (
        <DocumentFormModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />
      )}
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <Header
          title="Documents"
          subtitle="A collection of important documents"
        />
        <div className="flex gap-2">
          {/* <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
            <IconFilter size={20} />
            Filter
          </button> */}
          <button
            onClick={() => setIsUploadModalOpen((prev) => !prev)}
            className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors"
          >
            <IconPlus size={20} />
            Upload
          </button>
        </div>
      </div>

      {/* Documents Grid */}
      {documents?.data?.length === 0 ? (
        <EmptyPlaceholder
          title="No documents yet"
          description="Upload the first document for this pet."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {documents?.data?.map((doc) => {
            return (
              <div
                onClick={async () => {
                  const newTab = window.open("", "_blank");
                  try {
                    const response = await getDocumentById(doc._id);

                    if (newTab) {
                      newTab.location.href = response.data?.url!;
                    }
                  } catch (error: any) {
                    newTab?.close();
                    console.error("Error fetching attachment:", error.response);
                    toast("Failed to fetch attachment.");
                  }
                }}
                key={doc._id}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 border-neutral-300 bg-white p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
              >
                {/* Document Preview Canvas with Offset Hover Effect */}
                <div className="relative h-48 overflow-hidden rounded-md bg-accent">
                  <div className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden rounded-md border border-neutral-300 bg-zinc-50 p-3 transition-transform duration-200 ease-out group-hover:scale-[1.02]">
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
                      src={
                        doc.format === "pdf"
                          ? "/pdf_illustration.png"
                          : "/jpg_illustration.png"
                      }
                      alt={`${doc.format} illustration`}
                      className="h-25 w-25 object-contain"
                    />
                  </div>
                </div>

                {/* Info Content Section */}
                <article className="flex flex-col items-start gap-1 px-1 pb-1 pt-3">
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
