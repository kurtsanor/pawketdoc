import axiosInstance from "@/lib/axios";

/**
 * Deletes a record by its ID.
 * @param recordId the ID of the record to delete
 * @returns a promise that resolves when the record is deleted
 */
export const deleteRecord = async (recordId: string): Promise<void> => {
  const response = await axiosInstance.delete(`/api/records/${recordId}`);
  return response.data;
};
