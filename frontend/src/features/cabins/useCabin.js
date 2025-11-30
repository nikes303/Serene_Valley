import { useQuery } from "@tanstack/react-query";
import { getCabin } from "@/services/cabinService";

export function useCabin(id) {
  const {
    isLoading,
    data: cabin,
    error,
  } = useQuery({
    queryKey: ["cabin", id],
    queryFn: () => getCabin(id),
  });

  return { isLoading, error, cabin };
}
