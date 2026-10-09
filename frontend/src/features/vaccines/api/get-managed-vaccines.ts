import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { ManagedVaccine } from "../types/vaccine.types";

/**
 * Retrieves all vaccines, including inactive ones, for the admin vaccine catalog.
 * @returns the list of vaccines with their manufacturers and record counts
 */
export const getManagedVaccines = async (): Promise<
  ApiResponse<ManagedVaccine[]>
> => {
  const response = await axiosInstance.get("/api/vaccines/manage");
  return response.data;
};
