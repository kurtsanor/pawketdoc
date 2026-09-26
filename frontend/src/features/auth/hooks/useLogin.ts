import { useMutation } from "@tanstack/react-query";
import { login } from "../api/login";
import { me } from "../api/me";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { queryClient } from "@/lib/query-client";

/**
 * Hook to handle user login functionality.
 * It calls the `login` function from the API layer to perform the login operation.
 * @returns the trigger to the login operation and handle its state (loading, error, success).
 */
export const useLogin = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: async () => {
      const user = await queryClient.fetchQuery({
        queryKey: ["me"],
        queryFn: me,
      });

      toast("Logged in successfully!");

      const redirectByRole: Record<string, string> = {
        OWNER: "/dashboard",
        VETERINARIAN: "/shared",
        LGU: "/lgu",
        ADMIN: "/audit-logs",
      };

      navigate(redirectByRole[user.data.role] ?? "/dashboard");
    },
    onError: (error: any) => {
      console.log(error.response);
      toast(error.response.data.message || "Login failed. Please try again.");
    },
  });
};
