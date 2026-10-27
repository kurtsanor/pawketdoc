import axiosInstance from "@/lib/axios"

export const removePet = async (petId : string, keepVetRecords = false) => {
    const response = await axiosInstance.delete(`/api/pets/${petId}`, {
        params: keepVetRecords ? { keepVetRecords: true } : undefined,
    });
    return response.data;
}