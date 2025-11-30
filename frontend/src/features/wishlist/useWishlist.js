import { useQuery } from "@tanstack/react-query";
import { getWishlist } from "@/services/wishlistService";

export function useWishlist() {
  const {
    isLoading,
    data: wishlist,
    error,
  } = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
  });

  return { isLoading, error, wishlist };
}
