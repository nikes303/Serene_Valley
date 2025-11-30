import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { removeFromWishlist as removeFromWishlistApi } from "@/services/wishlistService";

export function useRemoveFromWishlist() {
  const queryClient = useQueryClient();
  const { mutate: removeFromWishlist, isLoading: isRemoving } = useMutation({
    mutationFn: (cabinId) => removeFromWishlistApi(cabinId),
    onSuccess: () => {
      toast.success("Cabin removed from your wishlist");
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isRemoving, removeFromWishlist };
}
