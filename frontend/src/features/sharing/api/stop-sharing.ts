import axiosInstance from "@/lib/axios";

/**
 * Stops all sharing for a pet: removes its share links and revokes all access.
 * @param petId the id of the pet
 */
export const stopSharing = async (petId: string): Promise<void> => {
  await axiosInstance.delete(`/api/shares/pets/${petId}`);
};
