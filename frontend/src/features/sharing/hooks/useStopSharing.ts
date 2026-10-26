import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { queryClient } from "@/lib/query-client";
import { stopSharing } from "../api/stop-sharing";

/** Hook to stop all sharing (links and vet access) for a pet. */
export const useStopSharing = () => {
  return useMutation({
    mutationFn: stopSharing,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["access"] });
      toast("Sharing stopped. All links and access were removed.");
    },
    onError: () => {
      toast.error("Failed to stop sharing");
    },
  });
};
