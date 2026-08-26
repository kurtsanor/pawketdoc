import { useMutation } from "@tanstack/react-query";
import { register } from "../api/register";

/**
 * Hook to handle user registration functionality.
 * It calls the `register` function from the API layer to perform the registration operation.
 * @returns the trigger to the registration operation and handle its state (loading, error, success).
 */
export const useRegister = () => {
  return useMutation({
    mutationFn: register,
    onError: (error: any) => {
      console.error("Registration failed:", error.response);
    },
  });
};
