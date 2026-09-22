import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { LguAnalytics } from "../types/analytics.types";

/**
 * Fetches analytics data for the LGU dashboard.
 * @returns the LGU analytics data wrapped in the standard API response
 */
export const getLguAnalytics = async (): Promise<ApiResponse<LguAnalytics>> => {
  const response = await axiosInstance.get("/api/analytics/lgu");
  return response.data;
};
