import styled from "styled-components";
import { format, isToday } from "date-fns";
import {
  HiArrowDownOnSquare,
  HiArrowUpOnSquare,
  HiEye,
  HiTrash,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

import Tag from "@/components/ui/data-display/Tag";
import Table from "@/components/ui/data-display/Table";
import Modal from "@/components/ui/overlays/Modal";
import Menus from "@/components/ui/overlays/Menus";
import ConfirmDelete from "@/components/ui/overlays/ConfirmDelete";

import { formatCurrency } from "@/utils/helpers";
import { formatDistanceFromNow } from "@/utils/helpers";
import { useCheckout } from "@/features/bookings/useCheckout";
import { useDeleteBooking } from "@/features/bookings/useDeleteBooking";

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const CabinImage = styled.img`
  width: 4.8rem;
  height: 3.2rem;
  object-fit: cover;
  border-radius: var(--border-radius-sm);
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Amount = styled.div`
  font-family: "Sono";
  font-weight: 500;
`;

function BookingRow({ booking }) {
  // ✅ MOVE HOOKS TO THE TOP - This fixes the Rules of Hooks violation
  const navigate = useNavigate();
  const { checkout, isCheckingOut } = useCheckout();
  const { deleteBooking, isDeleting } = useDeleteBooking();

  // ✅ NOW do the null check AFTER hooks
  if (!booking) {
    console.warn("BookingRow: No booking data provided");
    return null;
  }

  // ✅ SAFE DESTRUCTURING WITH FALLBACKS
  const {
    _id: bookingId, // Your backend uses _id, not id
    startDate,
    endDate,
    numNights,
    totalPrice,
    status,
    user = {}, // Your backend uses 'user', not 'guests'
    cabin = {}, // Your backend uses 'cabin', not 'cabins'
  } = booking;

  // ✅ SAFE DATA ACCESS
  const guestName = user?.fullName || user?.name || "Guest";
  const email = user?.email || "No email";
  const cabinName = cabin?.name || "Unknown Cabin";

  // ✅ FIX IMAGE HANDLING - Your backend uses 'images' array
  const getCabinImage = () => {
    const imagePath = cabin?.images?.[0];

    // If no image, return default
    if (!imagePath) {
      return "/cabin-images/default-cabin.jpg";
    }

    console.log("Cabin image path:", imagePath); // Debug log

    // If it's an uploaded image (from backend uploads folder)
    if (imagePath.startsWith("/uploads")) {
      const apiUrl =
        import.meta.env.VITE_API_URL || "http://localhost:5000/api";
      return `${apiUrl.replace("/api", "")}${imagePath}`;
    }

    // If it's already a full URL (from cloud storage or external source)
    if (imagePath.startsWith("http")) {
      return imagePath;
    }

    // Extract cabin number from cabin name for local images
    // Cabin names are typically like "001", "002", etc.
    let cabinNumber = "001"; // Default

    // Try to extract numbers from cabin name
    const numberMatch = cabinName.match(/(\d+)/);
    if (numberMatch) {
      cabinNumber = numberMatch[1].padStart(3, "0");
    } else {
      // If no numbers found, try from image path
      const pathMatch = imagePath.match(/(\d+)\./);
      if (pathMatch) {
        cabinNumber = pathMatch[1].padStart(3, "0");
      }
    }

    return `/cabin-images/${cabinNumber}.jpg`;
  };

  const cabinImage = getCabinImage();

  // ✅ UPDATE STATUS MAPPING FOR YOUR BACKEND
  const statusToTagName = {
    pending: "blue",
    verified: "green",
    declined: "red",
    "checked-in": "green",
    "checked-out": "silver",
    cancelled: "red",
  };

  return (
    <Table.Row>
      {/* Cabin Cell */}
      <Cabin>
        <CabinImage
          src={cabinImage}
          alt={`Photo of ${cabinName}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/cabin-images/default.jpg";
          }}
        />
        {cabinName}
      </Cabin>

      {/* Guest Cell */}
      <Stacked>
        <span>{guestName}</span>
        <span>{email}</span>
      </Stacked>

      {/* Dates Cell */}
      <Stacked>
        <span>
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}{" "}
          &rarr; {numNights} night stay
        </span>
        <span>
          {format(new Date(startDate), "MMM dd yyyy")} &mdash;{" "}
          {format(new Date(endDate), "MMM dd yyyy")}
        </span>
      </Stacked>

      {/* Status Cell */}
      <Tag type={statusToTagName[status] || "blue"}>
        {status?.replace("-", " ") || "Unknown"}
      </Tag>

      {/* Amount Cell */}
      <Amount>{formatCurrency(totalPrice || 0)}</Amount>

      {/* Actions Cell */}
      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={bookingId} />
          <Menus.List id={bookingId}>
            <Menus.Button
              icon={<HiEye />}
              onClick={() => navigate(`/bookings/${bookingId}`)}
            >
              See details
            </Menus.Button>

            {/* ✅ UPDATE STATUS CHECKS FOR YOUR BACKEND */}
            {status === "pending" && (
              <Menus.Button
                icon={<HiArrowDownOnSquare />}
                onClick={() => navigate(`/checkin/${bookingId}`)}
              >
                Check in
              </Menus.Button>
            )}

            {status === "checked-in" && (
              <Menus.Button
                icon={<HiArrowUpOnSquare />}
                onClick={() => checkout(bookingId)}
                disabled={isCheckingOut}
              >
                Check out
              </Menus.Button>
            )}

            <Modal.Open opens="delete">
              <Menus.Button icon={<HiTrash />}>Delete booking</Menus.Button>
            </Modal.Open>
          </Menus.List>
        </Menus.Menu>

        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="booking"
            disabled={isDeleting}
            onConfirm={() => deleteBooking(bookingId)}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}

export default BookingRow;
