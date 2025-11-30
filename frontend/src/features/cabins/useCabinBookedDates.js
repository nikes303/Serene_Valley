import { useQuery } from "@tanstack/react-query";
import { getCabinBookedDates } from "@/services/cabinService";

export function useCabinBookedDates(id) {
  const {
    isLoading,
    data: bookedDates,
    error,
  } = useQuery({
    queryKey: ["cabinBookedDates", id],
    queryFn: () => getCabinBookedDates(id),
  });

  return { isLoading, error, bookedDates };
}
