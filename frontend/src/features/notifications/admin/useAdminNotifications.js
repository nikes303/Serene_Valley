import { useQuery } from "@tanstack/react-query";
// Correct the service import path if needed
import { getNotifications } from "@/services/notificationService";

// 👇 Ensure "export function" is used for a named export
export function useAdminNotifications() {
  const {
    isLoading,
    data: notifications,
    error,
  } = useQuery({
    queryKey: ["notifications"], // Or ['admin-notifications']
    queryFn: getNotifications,
  });

  return { isLoading, error, notifications };
}
