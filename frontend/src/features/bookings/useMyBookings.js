import { useQuery } from "@tanstack/react-query";
import { getMyBookings } from "@/services/bookingService";

export function useMyBookings() {
  const {
    isLoading,
    data: bookings,
    error,
  } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: getMyBookings,
  });

  return { isLoading, error, bookings };
}
