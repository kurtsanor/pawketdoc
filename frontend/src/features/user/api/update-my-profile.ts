import axiosInstance from "@/lib/axios";

export type UpdateMyProfilePayload = {
  firstName: string;
  lastName: string;
  location: string;
};

/** Updates the signed-in owner's name and location. */
export const updateMyProfile = async (data: UpdateMyProfilePayload) => {
  const response = await axiosInstance.patch("/api/users/me", data);
  return response.data;
};
