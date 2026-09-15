import axiosInstance from "@/lib/axios";

/**
 * Revokes a vet's access to a pet
 * @param petId the id of the pet
 * @param userId the id of the vet
 * @returns void
 */
export const revokeAccess = async ({
  petId,
  userId,
}: {
  petId: string;
  userId: string;
}): Promise<void> => {
  const response = await axiosInstance.delete(`/api/access/pets/${petId}`, {
    data: {
      toRevokeUserId: userId,
    },
  });
  return response.data;
};
