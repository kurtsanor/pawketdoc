import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { ManufacturerOption } from "../types/vaccine.types";

/**
 * Retrieves the active manufacturers that can be assigned to a vaccine.
 * @returns the list of active manufacturers
 */
export const getManufacturers = async (): Promise<
  ApiResponse<ManufacturerOption[]>
> => {
  const response = await axiosInstance.get("/api/vaccines/manufacturers");
  return response.data;
};
