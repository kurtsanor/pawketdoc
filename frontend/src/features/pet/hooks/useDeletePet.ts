import { useMutation, useQueryClient } from "@tanstack/react-query"
import { removePet } from "../api/delete-pet"
import toast from "react-hot-toast";

export const useDeletePet = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (petId: string) => {
            try {
                return await removePet(petId);
            } catch (error: any) {
                // 409 = the pet has veterinarian-written records: ask for consent to keep them
                if (
                    error?.response?.status === 409 &&
                    window.confirm(
                        "This pet has records written by a veterinarian. If you delete this pet, those records will be KEPT (without the pet's name or photo, and no longer linked to your account), and everything else is deleted. Do you agree and want to continue?",
                    )
                ) {
                    return await removePet(petId, true);
                }
                throw error;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["pets"] }); // Invalidate the "pets" query to refetch the list of pets
            toast("Pet deleted successfully!");
        },
        onError: (error: any) => {
            toast(
                error?.response?.data?.message ??
                    "Failed to delete pet. Please try again.",
            );
        },
    });
}