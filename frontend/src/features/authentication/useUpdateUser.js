// src/features/authentication/useUpdateUser.js - UPDATED
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { updateCurrentUser } from "@/services/authService";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isLoading: isUpdating } = useMutation({
    mutationFn: updateCurrentUser, // This now handles both JSON and FormData
    onSuccess: (updatedUser) => {
      toast.success("User account successfully updated");
      queryClient.setQueryData(["user"], updatedUser);
    },
    onError: (err) => {
      console.error("Update error:", err);
      toast.error(
        err.response?.data?.error || err.message || "Failed to update user"
      );
    },
  });

  return { updateUser, isUpdating };
}
