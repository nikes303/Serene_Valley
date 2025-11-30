import styled from "styled-components";
import { useWishlist } from "./useWishlist";
import Spinner from "@/components/ui/feedback/Spinner";
import Empty from "@/components/ui/data-display/Empty";
import CabinListItem from "../cabins/CabinListItem"; // 👈 CHANGE THIS

const StyledWishlistLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

function WishlistLayout() {
  const { wishlist, isLoading } = useWishlist();

  if (isLoading) return <Spinner />;
  if (!wishlist || wishlist.length === 0) {
    return <Empty resourceName="wishlist" />;
  }

  // Extract the cabin data from the wishlist items
  const savedCabins = wishlist.map((item) => item.cabin);

  return (
    <StyledWishlistLayout>
      {savedCabins.map((cabin) => (
        // 👇 Use the new list item component
        <CabinListItem cabin={cabin} key={cabin._id} />
      ))}
    </StyledWishlistLayout>
  );
}

export default WishlistLayout;
