import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { cancelBooking as cancelBookingApi } from "@/services/bookingService";

export function useCancelBooking() {
  const queryClient = useQueryClient();

  const { mutate: cancelBooking, isLoading: isCancelling } = useMutation({
    mutationFn: (bookingId) => cancelBookingApi(bookingId),
    onSuccess: () => {
      toast.success("Booking successfully cancelled");
      // Invalidate the query to refetch the user's bookings and update the screen
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { cancelBooking, isCancelling };
}
