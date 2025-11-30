import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markAsRead as markAsReadApi } from "@/services/notificationService";
import { toast } from "react-hot-toast";

export function useMarkAsRead() {
  const queryClient = useQueryClient();

  const { mutate: markAsRead, isLoading } = useMutation({
    mutationFn: (id) => markAsReadApi(id),
    onSuccess: () => {
      // Refetch notifications after one is marked as read
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: () => toast.error("Failed to mark notification as read"),
  });

  return { markAsRead, isLoading };
}
