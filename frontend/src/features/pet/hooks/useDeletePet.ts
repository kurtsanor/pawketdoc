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
                        "Reminder: as stated in the Privacy Policy (section 5, How long we keep data), records written by a veterinarian are kept when you delete a pet. They will no longer show the pet's name or photo and will not be linked to your account. Everything else is deleted. Continue?",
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