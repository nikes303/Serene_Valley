import { useQuery } from "@tanstack/react-query";
import { getCabins } from "@/services/cabinService";
import { useSearchParams } from "react-router-dom";

export function useCabins() {
  const [searchParams] = useSearchParams();

  // Build the filters object from URL params
  const filters = {};
  if (searchParams.get("capacity") && searchParams.get("capacity") !== "all") {
    filters.capacity = searchParams.get("capacity");
  }
  if (searchParams.get("availableFrom")) {
    filters.availableFrom = searchParams.get("availableFrom");
  }

  const {
    isLoading,
    data: cabins,
    error,
  } = useQuery({
    // Add filters to the queryKey to refetch when they change
    queryKey: ["cabins", filters],
    // Pass the filters object to the service function
    queryFn: () => getCabins(filters),
  });

  return { isLoading, error, cabins };
}
