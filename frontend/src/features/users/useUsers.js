import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "@/services/adminService";

export function useUsers() {
  const {
    isLoading,
    data: users,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  return { isLoading, error, users };
}
