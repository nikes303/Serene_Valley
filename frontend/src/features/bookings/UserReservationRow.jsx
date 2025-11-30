import styled from "styled-components";
import Tag from "@/components/ui/data-display/Tag";
import Table from "@/components/ui/data-display/Table";
import Modal from "@/components/ui/overlays/Modal";
import Menus from "@/components/ui/overlays/Menus";
import ConfirmDelete from "@/components/ui/overlays/ConfirmDelete";
import { HiTrash } from "react-icons/hi2";
import { formatCurrency } from "@/utils/helpers";
import { formatDate } from "@/utils/formatDate";
import { useCancelBooking } from "@/features/bookings/useCancelBooking";

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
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

function UserReservationRow({ booking }) {
  const { cancelBooking, isCancelling } = useCancelBooking();

  const {
    _id: bookingId,
    startDate,
    endDate,
    totalPrice,
    status,
    cabin: { name: cabinName },
  } = booking;

  const statusToTagName = {
    pending: "blue",
    verified: "green",
    declined: "red",
    "checked-in": "green",
    cancelled: "silver",
  };

  return (
    <Table.Row>
      <td>
        <Cabin>{cabinName}</Cabin>
      </td>

      <td>
        <Stacked>
          <span>{formatDate(startDate)} &rarr;</span>
          <span>{formatDate(endDate)}</span>
        </Stacked>
      </td>

      <td>
        <Tag type={statusToTagName[status]}>{status}</Tag>
      </td>

      <td>
        <Amount>{formatCurrency(totalPrice)}</Amount>
      </td>

      <td>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={bookingId} />
            <Menus.List id={bookingId}>
              {(status === "pending" || status === "verified") && (
                <Modal.Open opens="cancel">
                  <Menus.Button icon={<HiTrash />}>Cancel</Menus.Button>
                </Modal.Open>
              )}
            </Menus.List>
          </Menus.Menu>

          <Modal.Window name="cancel">
            <ConfirmDelete
              resourceName="reservation"
              disabled={isCancelling}
              onConfirm={() => cancelBooking(bookingId)}
            />
          </Modal.Window>
        </Modal>
      </td>
    </Table.Row>
  );
}

export default UserReservationRow;
