import axiosInstance from "@/lib/axios";

/**
 * Enable a user account by sending a POST request to the server.
 * @param userId the ID of the user to be enabled.
 * @returns the response data from the server, which is expected to be a success message.
 */
export const disableUser = async (userId: string): Promise<void> => {
  const response = await axiosInstance.post(`/api/users/${userId}/disable`);
  return response.data;
};
