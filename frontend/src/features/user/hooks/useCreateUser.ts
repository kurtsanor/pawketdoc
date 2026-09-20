import { useMutation } from "@tanstack/react-query";
import { createUser } from "../api/create-user";
import toast from "react-hot-toast";
import { queryClient } from "@/lib/query-client";

/**
 * Hook for creating a new user in the system. It uses the useMutation hook from react-query to handle the mutation process, including sending the user data to the backend API and handling success or error responses.
 * @returns the mutation object returned by useMutation, which includes methods and properties for managing the mutation state and triggering the mutation.
 */
export const useCreateUser = () => {
  return useMutation({
    mutationFn: createUser,
    onSuccess: (data) => {
      toast("User has been created");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
