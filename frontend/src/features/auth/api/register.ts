import axiosInstance from "@/lib/axios";
import type { RegisterResponse } from "../types/auth.types";

/**
 * Registers a new user with the provided registration data.
 * @param data the registration request payload containing user details
 * @returns the response from the registration API call
 */
export const register = async (data: FormData): Promise<RegisterResponse> => {
  return await axiosInstance.post("/api/auth/register", data);
};
