import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBookingStatus } from "@/services/bookingService";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: checkin, isLoading: isCheckingIn } = useMutation({
    mutationFn: (bookingId) =>
      updateBookingStatus(bookingId, {
        status: "checked-in",
      }),
    onSuccess: (data) => {
      toast.success(`Booking #${data._id} successfully checked in`);
      // Invalidate all booking queries to refetch and update UI
      queryClient.invalidateQueries({ active: true });
      navigate("/admin/dashboard");
    },
    onError: () => toast.error("There was an error while checking in"),
  });

  return { checkin, isCheckingIn };
}
