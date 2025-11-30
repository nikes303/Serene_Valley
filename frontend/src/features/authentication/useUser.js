import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/services/authService";

export function useUser() {
  const { isLoading, data: user } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      try {
        return await getCurrentUser();
      } catch (error) {
        if (error.response?.status === 401) return null;
        throw error;
      }
    },
    retry: false,
    // 👇 ADD THIS LINE
    staleTime: 60 * 1000, // 1 minute
  });

  return {
    isLoading,
    user,
    isAuthenticated: !!user,
  };
}
