import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
import BookingTable from "@/features/bookings/BookingsTable";
import BookingTableOperations from "@/features/bookings/BookingTableOperations";
import AddBooking from "@/features/bookings/AddBooking";

function Bookings() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All bookings</Heading>
        <BookingTableOperations />
      </Row>
      <AddBooking />
      <BookingTable />
    </>
  );
}

export default Bookings;
