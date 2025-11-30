import { useSearchParams } from "react-router-dom";
import Table from "@/components/ui/data-display/Table";
import Menus from "@/components/ui/overlays/Menus";
import Empty from "@/components/ui/data-display/Empty";
import Spinner from "@/components/ui/feedback/Spinner";
import { useMyBookings } from "@/features/bookings/useMyBookings";
import UserReservationRow from "@/features/bookings/UserReservationRow";

function UserReservationsTable() {
  const { bookings, isLoading } = useMyBookings();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!bookings.length) return <Empty resourceName="reservations" />;

  const filterValue = searchParams.get("status") || "all";
  let filteredBookings;

  if (filterValue === "all") {
    filteredBookings = bookings;
  } else {
    filteredBookings = bookings.filter(
      (booking) => booking.status === filterValue
    );
  }

  return (
    <Menus>
      <Table columns="1.2fr 1.2fr 1.4fr 1fr 1fr">
        <Table.Header>
          <div>Cabin</div>
          <div>Dates</div>
          <div>Status</div>
          <div>Amount</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={filteredBookings}
          render={(booking) => (
            <UserReservationRow key={booking._id} booking={booking} />
          )}
        />
      </Table>
    </Menus>
  );
}

export default UserReservationsTable;
