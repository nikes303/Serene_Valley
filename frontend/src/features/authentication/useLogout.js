import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isLoading } = useMutation({
    // Since logout is a client-side action, we don't need a service function.
    // The "mutation" is the act of clearing the cache and navigating.
    mutationFn: () => {
      // We don't need to call a service, just clear local storage
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    onSuccess: () => {
      // This is the most important step: remove all cached data
      queryClient.removeQueries();
      navigate("/login", { replace: true });
    },
  });

  return { logout, isLoading };
}
