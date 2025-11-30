import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { addToWishlist as addToWishlistApi } from "@/services/wishlistService";

export function useAddToWishlist() {
  const queryClient = useQueryClient();
  const { mutate: addToWishlist, isLoading: isAdding } = useMutation({
    mutationFn: (cabinId) => addToWishlistApi(cabinId),
    onSuccess: () => {
      toast.success("Cabin added to your wishlist");
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isAdding, addToWishlist };
}
