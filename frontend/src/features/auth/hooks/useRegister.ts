import { useMutation } from "@tanstack/react-query";
import { register } from "../api/register";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

/**
 * Hook to handle user registration functionality.
 * It calls the `register` function from the API layer to perform the registration operation.
 * @returns the trigger to the registration operation and handle its state (loading, error, success).
 */
export const useRegister = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: register,
    onSuccess: (_, variables) => {
      const role = variables instanceof FormData
        ? variables.get("role")
        : null;

      if (role === "VETERINARIAN" || role === "LGU") {
        toast(
          "Registration successful! Your account is now under verification. Please wait for the verification process. You will receive an email once your account has been approved.",
        );
      } else {
        toast(
          "Registration successful! Check your email to verify your account before logging in.",
        );
      }

      navigate("/login");
    },
    onError: (error: any) => {
      console.error("Registration failed:", error.response);
      toast("Registration failed. Please try again.");
    },
  });
};