import { useEffect, useState } from "react";
import styled from "styled-components";
import { useMoveBack } from "@/hooks/useMoveBack";
import { useBookings } from "@/features/bookings/useBookings";
import { useCheckin } from "@/features/bookings/useCheckin"; // Assuming this hook exists

import BookingDataBox from "@/features/bookings/BookingDataBox";
import Row from "@/components/ui/layout/Row";
import Heading from "@/components/ui/data-display/Heading";
import ButtonGroup from "@/components/ui/form/ButtonGroup";
import Button from "@/components/ui/form/Button";
import Checkbox from "@/components/ui/form/Checkbox";
import Spinner from "@/components/ui/feedback/Spinner";
import { formatCurrency } from "@/utils/helpers";

const Box = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  const [confirmPaid, setConfirmPaid] = useState(false);
  const moveBack = useMoveBack();
  const { booking, isLoading } = useBookings();
  const { checkin, isCheckingIn } = useCheckin();

  // The booking object might not have this field, so we default it
  const { _id: bookingId, user, totalPrice, status } = booking || {};

  const isPaid = status !== "pending"; // A simplified check

  useEffect(() => setConfirmPaid(isPaid ?? false), [isPaid]);

  if (isLoading) return <Spinner />;

  function handleCheckin() {
    if (!confirmPaid) return;
    checkin(bookingId);
  }

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Check in booking #{bookingId?.slice(-6)}</Heading>
        <Button onClick={moveBack}>&larr; Back</Button>
      </Row>

      <BookingDataBox booking={booking} />

      {!isPaid && (
        <Box>
          <Checkbox
            checked={confirmPaid}
            onChange={() => setConfirmPaid((confirm) => !confirm)}
            id="confirm"
          >
            I confirm that {user.name} has paid the total amount of{" "}
            {formatCurrency(totalPrice)}.
          </Checkbox>
        </Box>
      )}

      <ButtonGroup>
        <Button onClick={handleCheckin} disabled={!confirmPaid || isCheckingIn}>
          Check in booking #{bookingId?.slice(-6)}
        </Button>
        <Button variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
