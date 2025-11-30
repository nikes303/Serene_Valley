// src/features/authentication/useSignup.js

import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
// 👇 1. Corrected service function import
import { registerUser } from "@/services/authService";

export function useSignup() {
  const { mutate: signup, isLoading } = useMutation({
    mutationFn: registerUser,
    onSuccess: (user) => {
      // 👇 2. Adjusted toast message for your app's flow
      toast.success("Account successfully created! You can now log in.");
    },
  });

  return { signup, isLoading };
}
