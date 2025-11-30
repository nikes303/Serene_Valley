import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/services/notificationService";

export function useNotifications() {
  const {
    isLoading,
    data: notifications,
    error,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
  });

  return { isLoading, error, notifications };
}
