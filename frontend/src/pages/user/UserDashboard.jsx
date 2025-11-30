import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
import UserWelcome from "@/features/analytics/user/UserWelcome";
import MyBookingsSummary from "@/features/analytics/user/MyBookingsSummary";
import ContactForm from "@/features/notifications/user/ContactForm";

function UserDashboard() {
  return (
    <>
      <Row type="horizontal">
        {/* This component will display the "Welcome back, {name}!" message */}
        <UserWelcome />
      </Row>

      <Row type="vertical">
        <Heading as="h2">Your Bookings Summary</Heading>
        {/* This component will show the user's next upcoming trip */}
        <MyBookingsSummary />
      </Row>

      <Row type="vertical">
        <Heading as="h2">Contact Us</Heading>
        <p>Have a question? Send us a message directly.</p>
        {/* This component renders the contact form */}
        <ContactForm />
      </Row>
    </>
  );
}

export default UserDashboard;
