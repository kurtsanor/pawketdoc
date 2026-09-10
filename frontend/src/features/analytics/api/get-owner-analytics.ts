import axiosInstance from "@/lib/axios";
import type { PetOwnerAnalytics } from "../types/analytics.types";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Hook to fetch analytics data for the currently authenticated pet owner.
 * @returns the result of the query, including data, loading state, and error state
 */
export const getOwnerAnalytics = async (): Promise<
  ApiResponse<PetOwnerAnalytics>
> => {
  const response = await axiosInstance.get("/api/analytics/pet-owner");
  return response.data;
};
