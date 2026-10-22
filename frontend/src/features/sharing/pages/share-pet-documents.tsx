import { IconDotsVertical } from "@tabler/icons-react";
import { useParams } from "react-router-dom";
import { useSharedDocuments } from "../hooks/useSharedDocuments";
import { formatDate } from "@/utils/dateFormatter";
import toast from "react-hot-toast";
import { getSharedDocument } from "../api/get-shared-document";
import EmptyPlaceholder from "@/shared/components/empty-placeholder";

export const SharePetDocumentsPage = () => {
  const { token } = useParams<{ token: string }>();
  const { data: documents, isLoading } = useSharedDocuments(token!);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex w-full max-w-6xl flex-col gap-5 p-0">
      {documents?.data?.length === 0 ? (
        <EmptyPlaceholder
          title="No documents yet"
          description="There are no documents to display right now."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {documents?.data?.map((doc) => (
            <div
              onClick={async () => {
                const newTab = window.open("", "_blank");
                try {
                  const response = await getSharedDocument(token!, doc._id);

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
              <div className="relative h-48 rounded-md rounded-b-none bg-accent">
                <div className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden rounded-md border border-neutral-300 bg-zinc-50 p-3 transition-transform duration-200 ease-out group-hover:scale-[1.02]">
                  <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between">
                    <button
                      className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-200/50 hover:text-zinc-600"
                      title="Options"
                    >
                      <IconDotsVertical size={18} />
                    </button>
                  </div>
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

              <article className="flex flex-col items-start gap-1 py-2.5">
                <h2
                  className="w-full truncate text-lg font-semibold leading-snug text-zinc-800"
                  title={doc.fileName}
                >
                  {doc.fileName}
                </h2>
                <p className="mb-1 text-sm leading-none text-zinc-500">
                  {formatDate(doc.createdAt)}
                </p>
                <p className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold">
                  {doc.format}
                </p>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
