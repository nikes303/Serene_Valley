import Heading from "@/components/ui/data-display/Heading";
import WishlistLayout from "@/features/wishlist/WishlistLayout";

function Wishlist() {
  return (
    <>
      <Heading as="h1">Your Wishlist</Heading>
      <p>Your saved cabins for future trips.</p>
      <WishlistLayout />
    </>
  );
}

export default Wishlist;
