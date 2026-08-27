import type { LoginRequest, LoginResponse } from "../types/auth.types";
import axiosInstance from "@/lib/axios";

/**
 * Logs in a user with the provided email and password.
 * @param payload the login request payload containing email and password
 * @returns the response from the login API call
 */
export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post("/api/auth/login", payload);
  return response.data;
};
