import { useParams } from "react-router-dom";
import styled from "styled-components";
import { useCabin } from "./useCabin";
import { useCabinBookedDates } from "./useCabinBookedDates";
import { useSettings } from "../settings/useSettings";
import Spinner from "@/components/ui/feedback/Spinner";
import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
import DateSelector from "./DateSelector";
import { API_URL } from "@/services/api";
import { HiUsers } from "react-icons/hi2";

const DetailLayout = styled.div`
  display: grid;
  grid-template-columns: 3fr 4fr;
  gap: 6rem;
  border: 1px solid var(--color-grey-200);
  padding: 3rem;
  margin-bottom: 4rem;
`;

const Image = styled.img`
  width: 100%;
  object-fit: cover;
`;

const InfoList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 2rem;
`;

const InfoItem = styled.li`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  font-size: 1.8rem;

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-brand-600);
  }
`;

function CabinDetail() {
  const { cabinId } = useParams();
  const { cabin, isLoading: isLoadingCabin } = useCabin(cabinId);
  const { bookedDates, isLoading: isLoadingBookedDates } =
    useCabinBookedDates(cabinId);
  const { settings, isLoading: isLoadingSettings } = useSettings();

  if (isLoadingCabin || isLoadingBookedDates || isLoadingSettings)
    return <Spinner />;

  const { name, description, images, capacity } = cabin;

  // FIXED: Correct image URL logic for public/cabin-images folder
  const getImageUrl = () => {
    const imagePath = images?.[0];

    if (!imagePath) {
      console.log(`No image found for cabin ${name}, using default`);
      return "/cabin-images/default-cabin.jpg";
    }

    // Debug: log what we're working with
    console.log(`Cabin ${name} image path from DB:`, imagePath);

    // If it's an uploaded image (from backend uploads folder)
    if (imagePath.startsWith("/uploads")) {
      return `${API_URL.replace("/api", "")}${imagePath}`;
    }

    // Extract the cabin number from the image path
    // Handles: "cabin-001.jpg", "001.jpg", "/cabin-images/cabin-001.jpg", etc.
    let cabinNumber = name; // Use cabin name (which should be "001", "002", etc.)

    // Try to extract number from the image path string
    const numberMatch = imagePath.match(/(\d+)\.jpg/);
    if (numberMatch) {
      cabinNumber = numberMatch[1].padStart(3, "0"); // Ensure 3 digits with leading zeros
    }

    // Construct the correct URL for files in public/cabin-images/
    const finalUrl = `/cabin-images/${cabinNumber}.jpg`;
    console.log(`Final image URL for cabin ${name}:`, finalUrl);

    return finalUrl;
  };

  const imageUrl = getImageUrl();

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">{name}</Heading>
      </Row>

      <DetailLayout>
        <div>
          <Image
            src={imageUrl}
            alt={`Photo of ${name}`}
            onError={(e) => {
              console.error(`Failed to load image: ${imageUrl}`);
              // Fallback to default image
              e.target.src = "/cabin-images/default-cabin.jpg";
            }}
          />
        </div>
        <div>
          <Heading as="h3">About {name}</Heading>
          <p>{description}</p>
          <InfoList>
            <InfoItem>
              <HiUsers />
              <span>
                For up to <strong>{capacity}</strong> guests
              </span>
            </InfoItem>
          </InfoList>
        </div>
      </DetailLayout>

      <div>
        <Heading as="h2">Reserve your stay</Heading>
        <p>
          Select your check-in and check-out dates to see the price and book
          your cabin.
        </p>
        <DateSelector
          settings={settings}
          cabin={cabin}
          bookedDates={bookedDates}
        />
      </div>
    </>
  );
}

export default CabinDetail;
