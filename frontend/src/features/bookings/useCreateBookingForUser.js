import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { createBookingForUser as createBookingApi } from "@/services/adminService";

export function useCreateBookingForUser() {
  const queryClient = useQueryClient();

  const { mutate: createBookingForUser, isLoading: isCreating } = useMutation({
    mutationFn: (bookingData) => createBookingApi(bookingData),
    onSuccess: () => {
      toast.success("New booking successfully created");
      // Invalidate queries to refetch data on the bookings page
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { createBookingForUser, isCreating };
}
