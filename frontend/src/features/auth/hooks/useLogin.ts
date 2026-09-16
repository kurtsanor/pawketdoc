import { useMutation } from "@tanstack/react-query";
import { login } from "../api/login";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

/**
 * Hook to handle user login functionality.
 * It calls the `login` function from the API layer to perform the login operation.
 * @returns the trigger to the login operation and handle its state (loading, error, success).
 */
export const useLogin = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: () => {
      toast("Logged in successfully!");
      navigate("/dashboard");
    },
    onError: (error: any) => {
      console.log(error.response);
      toast(error.response.data.message || "Login failed. Please try again.");
    },
  });
};
