import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { exportPetData } from "../api/export-pet-data";

/** Downloads the authenticated owner's pets and records export. */
export const useExportPetData = () => {
  return useMutation({
    mutationFn: exportPetData,
    onSuccess: () => toast.success("Pet data export downloaded."),
    onError: () => toast.error("Unable to export pet data."),
  });
};
