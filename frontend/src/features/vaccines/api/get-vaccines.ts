import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { VaccineOption } from "../types/vaccine.types";

export const getVaccines = async (species: string): Promise<ApiResponse<VaccineOption[]>> => {
  const response = await axiosInstance.get("/api/vaccines", { params: { species } });
  return response.data;
};
