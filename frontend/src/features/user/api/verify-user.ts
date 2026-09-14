import axiosInstance from "@/lib/axios";

/**
 * Sets the verification status of a user to verified.
 * @param id - The ID of the user to verify.
 * @returns A promise that resolves when the user is successfully verified.
 */
export const verifyUser = async (id: string): Promise<void> => {
  const response = await axiosInstance.post(`/api/users/${id}/verify`);
  return response.data;
};
