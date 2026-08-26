import { useMutation } from "@tanstack/react-query";
import { login } from "../api/login";

/**
 * Hook to handle user login functionality.
 * It calls the `login` function from the API layer to perform the login operation.
 * @returns the trigger to the login operation and handle its state (loading, error, success).
 */
export const useLogin = () => {
  return useMutation({
    mutationFn: login,
  });
};
