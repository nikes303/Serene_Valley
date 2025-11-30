import { Link } from "react-router-dom";
import styled from "styled-components";
import { formatCurrency } from "@/utils/helpers";
import { HiUsers } from "react-icons/hi2";
import Heading from "@/components/ui/data-display/Heading";
import { API_URL } from "@/services/api";
import WishlistButton from "../wishlist/WishlistButton";
const StyledCabinListItem = styled.div`
  display: flex;
  border: 1px solid var(--color-grey-200);
  border-radius: var(--border-radius-md);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
`;

const ImageContainer = styled.div`
  flex: 1;
  position: relative;
  min-width: 25rem;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-top-left-radius: var(--border-radius-md);
  border-bottom-left-radius: var(--border-radius-md);
`;

const DetailsContainer = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
`;

const Details = styled.div`
  padding: 2rem 2.8rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Capacity = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.6rem;
  color: var(--color-grey-500);

  & svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-600);
  }
`;

const Price = styled.p`
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 1rem;

  & span:first-child {
    font-size: 3rem;
    font-weight: 400;
    font-family: "Sono";
  }

  & span:last-child {
    font-size: 1.4rem;
    color: var(--color-grey-500);
  }
`;

const DetailsLink = styled(Link)`
  border-top: 1px solid var(--color-grey-200);
  padding: 1.6rem 2.8rem;
  text-align: right;
  font-size: 1.6rem;
  color: var(--color-brand-600);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-50);
  }
`;

function CabinListItem({ cabin }) {
  const { _id: cabinId, name, capacity, pricePerNight, images } = cabin;

  // FIXED: Handle image paths correctly
  const getImageUrl = () => {
    const imagePath = images?.[0];

    if (!imagePath) {
      return "/cabin-images/default-cabin.jpg";
    }

    // If it's an uploaded image (starts with /uploads)
    if (imagePath.startsWith("/uploads")) {
      return `${API_URL.replace("/api", "")}${imagePath}`;
    }

    // Extract the cabin number from the image path
    // Handles formats like: "cabin-001.jpg", "001.jpg", "/cabin-images/cabin-001.jpg"
    let cabinNumber = name; // Default to cabin name

    // Try to extract number from image path
    const numberMatch = imagePath.match(/(\d+)\.jpg/);
    if (numberMatch) {
      cabinNumber = numberMatch[1].padStart(3, "0"); // Ensure 3 digits with leading zeros
    }

    // Use the actual file names you have (001.jpg, 002.jpg, etc.)
    return `/cabin-images/${cabinNumber}.jpg`;
  };

  const imageUrl = getImageUrl();

  return (
    <StyledCabinListItem>
      <ImageContainer>
        <WishlistButton cabinId={cabinId} />
        <Image
          src={imageUrl}
          alt={`Photo of ${name}`}
          onError={(e) => {
            console.error(`Failed to load cabin image: ${imageUrl}`);
            // Fallback to default image
            e.target.src = "/cabin-images/default-cabin.jpg";
          }}
        />
      </ImageContainer>

      <DetailsContainer>
        <Details>
          <Heading as="h3">{name}</Heading>
          <Capacity>
            <HiUsers /> For up to <strong>{capacity}</strong> guests
          </Capacity>
          <Price>
            <span>{formatCurrency(pricePerNight)}</span>
            <span>/ night</span>
          </Price>
        </Details>
        <DetailsLink to={`/cabins/${cabinId}`}>
          Details & reservation &rarr;
        </DetailsLink>
      </DetailsContainer>
    </StyledCabinListItem>
  );
}

export default CabinListItem;
