import axiosInstance from "@/lib/axios";

export const exportPetData = async () => {
  const response = await axiosInstance.get<Blob>("/api/exports/pets", {
    responseType: "blob",
  });
  const disposition = response.headers["content-disposition"] as
    | string
    | undefined;
  const fileName =
    disposition?.match(/filename="?([^";]+)"?/i)?.[1] ??
    "pawketdoc-pet-data.zip";
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};
