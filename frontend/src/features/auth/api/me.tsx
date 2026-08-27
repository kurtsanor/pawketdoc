import axiosInstance from "@/lib/axios";
import type { MeResponse } from "../types/auth.types";

/**
 * Retrieves the currently authenticated user's information.
 * @returns the response from the API call containing user data
 */
export const me = async (): Promise<MeResponse> => {
  const response = await axiosInstance.get("/api/auth/me");
  return response.data;
};
