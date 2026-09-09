import { useMutation } from "@tanstack/react-query";
import { createAppointment } from "../api/create-appointment";
import { toast } from "react-hot-toast";

/**
 * Hook for creating a new appointment using React Query's useMutation.
 * @returns the mutation object that can be used to trigger the appointment creation process and handle its state (loading, success, error).
 */
export const useCreateAppointment = () => {
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: (data) => {
      toast("Appointment created successfully");
    },
    onError: (error: any) => {
      console.log(error.response);
    },
  });
};
