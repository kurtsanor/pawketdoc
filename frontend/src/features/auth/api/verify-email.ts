import axiosInstance from "@/lib/axios";

export const verifyEmail = async (token: string): Promise<{ message: string }> => {
  const response = await axiosInstance.post("/api/auth/verify-email", { token });
  return response.data;
};

export const resendVerification = async (
  email: string,
): Promise<{ message: string }> => {
  const response = await axiosInstance.post("/api/auth/resend-verification", {
    email,
  });
  return response.data;
};
