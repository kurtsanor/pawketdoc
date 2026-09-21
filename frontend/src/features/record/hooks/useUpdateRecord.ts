import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { queryClient } from "@/lib/query-client";
import { updateRecord } from "../api/update-record";

export const useUpdateRecord = () => {
  return useMutation({
    mutationFn: updateRecord,
    onSuccess: (response) => {
      if (response.data?._id) {
        console.log(response);
        queryClient.setQueryData(["record", response.data._id], response.data);
      }
      queryClient.invalidateQueries({ queryKey: ["records"] });
      toast("Record updated successfully!");
    },
    onError: (error: unknown) => {
      const responseMessage = (
        error as { response?: { data?: { message?: string } } }
      ).response?.data?.message;
      toast(responseMessage || "Failed to update record");
    },
  });
};
