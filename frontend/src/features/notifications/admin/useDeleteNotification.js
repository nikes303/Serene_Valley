import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { deleteNotification as deleteNotificationApi } from "@/services/notificationService"; // Use the correct service

export function useDeleteNotification() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteNotification } = useMutation({
    mutationFn: (id) => deleteNotificationApi(id), // Use the correct API function
    onSuccess: () => {
      toast.success("Notification successfully deleted");
      queryClient.invalidateQueries({ queryKey: ["notifications"] }); // Use the correct query key
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteNotification };
}
