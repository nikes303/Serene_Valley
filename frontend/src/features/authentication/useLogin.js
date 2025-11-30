import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { loginUser as loginApi } from "@/services/authService";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: login, isLoading } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (data) => {
      // 1. Save ONLY the token
      localStorage.setItem("token", data.token);
      // 2. Remove any old user data from localStorage
      localStorage.removeItem("user");

      // 3. Invalidate the query to force a fresh fetch
      queryClient.invalidateQueries({ queryKey: ["user"] });

      // 4. Navigate
      if (data.user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    },
    onError: (err) => {
      console.error("LOGIN ERROR", err);
      toast.error("Provided email or password are incorrect");
    },
  });

  return { login, isLoading };
}
