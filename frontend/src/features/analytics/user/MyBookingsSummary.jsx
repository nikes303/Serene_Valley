// This component would fetch only the user's bookings and show their next trip.
import { useQuery } from "@tanstack/react-query";
import { getMyBookings } from "@/services/bookingService"; // A new service function
import Card from "@/components/ui/data-display/Card";
import Spinner from "@/components/ui/feedback/Spinner";

function MyBookingsSummary() {
  // You would create a simple hook or just use useQuery directly here
  const { data: bookings, isLoading } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: getMyBookings,
  });

  if (isLoading) return <Spinner />;
  if (!bookings || bookings.length === 0) {
    return (
      <Card>
        <p>You have no upcoming bookings.</p>
      </Card>
    );
  }

  // Logic to find the next upcoming booking...
  const nextBooking = bookings[0]; // Assuming they are sorted by date

  return (
    <Card>
      Your next trip to {nextBooking.cabin.name} is on {nextBooking.startDate}.
    </Card>
  );
}

export default MyBookingsSummary;
