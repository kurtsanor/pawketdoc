import type { AccessList, User } from "@/features/user/types/user.types";
import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";

/**
 * Finds all vets who has access to this pet
 * @param petId the id of the pet
 * @returns an array of vets who has access
 */
export const findUsersWithAccessByPetId = async (
  petId: string,
): Promise<ApiResponse<AccessList[]>> => {
  const response = await axiosInstance.get(`/api/access/pets/${petId}`);
  return response.data;
};
