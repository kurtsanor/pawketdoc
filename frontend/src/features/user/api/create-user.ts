import axiosInstance from "@/lib/axios";
import type { CreateUserSchema } from "../schemas/user.schema";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Creates a new user in the system by sending a POST request to the backend API with the provided user data.
 * @param payload the user data to be sent in the request body, conforming to the CreateUserSchema type.
 * @returns the response data from the backend API after successfully creating the user.
 */
export const createUser = async (
  payload: CreateUserSchema,
): Promise<ApiResponse<undefined>> => {
  const response = await axiosInstance.post("/api/users", payload);
  return response.data;
};
