import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
import UserReservationsTable from "@/features/bookings/UserReservationsTable"; // A new feature component
import ReservationsFilter from "@/features/bookings/ReservationsFilter"; // A new feature component

function Reservations() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">My Reservations</Heading>
        <ReservationsFilter />
      </Row>

      <UserReservationsTable />
    </>
  );
}

export default Reservations;
