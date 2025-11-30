import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { createMessage as createMessageApi } from "@/services/messageService";

export function useCreateMessage() {
  const queryClient = useQueryClient();

  const { mutate: createMessage, isLoading: isCreating } = useMutation({
    mutationFn: createMessageApi,
    onSuccess: () => {
      toast.success("Your message has been sent successfully!");
      // Refetch messages for the admin if they are viewing the message list
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { createMessage, isCreating };
}
