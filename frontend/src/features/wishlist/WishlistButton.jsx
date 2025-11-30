import { HiHeart } from "react-icons/hi2";
import styled from "styled-components";
import { useWishlist } from "./useWishlist";
import { useAddToWishlist } from "./useAddToWishlist";
import { useRemoveFromWishlist } from "./useRemoveFromWishlist";
import SpinnerMini from "@/components/ui/feedback/SpinnerMini";

const StyledButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  z-index: 10;
  position: absolute;
  top: 1.2rem;
  right: 1.2rem;

  & svg {
    width: 2.8rem;
    height: 2.8rem;
    transition: all 0.2s;
  }
`;

function WishlistButton({ cabinId }) {
  const { wishlist, isLoading: isLoadingWishlist } = useWishlist();
  const { addToWishlist, isAdding } = useAddToWishlist();
  const { removeFromWishlist, isRemoving } = useRemoveFromWishlist();

  const isWorking = isAdding || isRemoving;

  if (isLoadingWishlist) return <SpinnerMini />;

  const isWishlisted = wishlist?.some((item) => item.cabin._id === cabinId);

  function handleWishlistToggle(e) {
    e.preventDefault(); // Prevent navigation when clicking the button
    if (isWishlisted) {
      removeFromWishlist(cabinId);
    } else {
      addToWishlist(cabinId);
    }
  }

  return (
    <StyledButton onClick={handleWishlistToggle} disabled={isWorking}>
      <HiHeart
        fill={isWishlisted ? "var(--color-red-700)" : "var(--color-grey-100)"}
        stroke={isWishlisted ? "var(--color-red-800)" : "var(--color-grey-500)"}
        strokeWidth={1.5}
      />
    </StyledButton>
  );
}

export default WishlistButton;
