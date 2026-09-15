import axiosInstance from "@/lib/axios";

/**
 * Grants a vet access to a pet
 * @param petId the id of the chosen pet
 * @param userId the id of the vet to grant
 * @returns void
 */
export const grantAccess = async ({
  petId,
  userId,
}: {
  petId: string;
  userId: string;
}): Promise<void> => {
  const response = await axiosInstance.post(`/api/access/pets/${petId}`, {
    toGrantUserId: userId,
  });
  return response.data;
};
