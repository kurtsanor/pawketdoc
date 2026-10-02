import axiosInstance from "@/lib/axios";

/**
 * Rejects a user and removes their associated registration attachments from the database.
 * @param userId the ID of the user to reject
 * @returns a promise that resolves when the operation is complete
 */
export const rejectUser = async (
  userId: string,
  rejectionReason: string,
): Promise<void> => {
  const response = await axiosInstance.post(`/api/users/${userId}/reject`, {
    rejectionReason,
  });
  return response.data;
};
