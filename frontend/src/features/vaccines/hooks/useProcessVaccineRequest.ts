import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";
import { processVaccineRequest } from "../api/process-vaccine-request";

/**
 * Processes a pending vaccine request and refreshes the catalog.
 * @returns the mutation state and submission methods
 */
export const useProcessVaccineRequest = () => useMutation({
  mutationFn: processVaccineRequest,
  onSuccess: (data) => {
    queryClient.invalidateQueries({ queryKey: ["vaccines"] });
    toast(data.message);
  },
});
