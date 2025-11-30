import BookingRow from "@/features/bookings/BookingRow";
import Table from "@/components/ui/data-display/Table";
import Menus from "@/components/ui/overlays/Menus";
import Empty from "@/components/ui/data-display/Empty";
import Spinner from "@/components/ui/feedback/Spinner";
import Pagination from "@/components/ui/data-display/Pagination";

import { useBookings } from "@/features/bookings/useBookings";

function BookingTable() {
  const { bookings, isLoading, count } = useBookings();

  if (isLoading) return <Spinner />;

  // ✅ Safe check before accessing .length
  if (!Array.isArray(bookings) || bookings.length === 0) {
    return <Empty resourceName="bookings" />;
  }

  return (
    <Menus>
      <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
        <Table.Header>
          <div>Cabin</div>
          <div>Guest</div>
          <div>Dates</div>
          <div>Status</div>
          <div>Amount</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={bookings}
          render={(booking) => (
            <BookingRow key={booking.id} booking={booking} />
          )}
        />

        <Table.Footer>
          <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default BookingTable;
