import axiosInstance from "@/lib/axios"

export const removePet = async (petId : string) => {
    const response = await axiosInstance.delete(`/api/pets/${petId}`);
    return response.data;
}