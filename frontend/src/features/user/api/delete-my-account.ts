import axiosInstance from "@/lib/axios";

export const deleteMyAccount = async (): Promise<void> => {
  await axiosInstance.delete("/api/users/me");
};
