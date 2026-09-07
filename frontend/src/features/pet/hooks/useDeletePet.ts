import { useMutation, useQueryClient } from "@tanstack/react-query"
import { removePet } from "../api/delete-pet"
import toast from "react-hot-toast";

export const useDeletePet = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: removePet,
        onSuccess: (_) => {
            queryClient.invalidateQueries({ queryKey: ["pets"] }); // Invalidate the "pets" query to refetch the list of pets
            toast("Pet deleted successfully!");
        },
        onError: (_) => {
            toast("Failed to deleted pet. Please try again.");
        },
    });
}