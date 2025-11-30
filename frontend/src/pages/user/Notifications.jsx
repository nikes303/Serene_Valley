import Heading from "@/components/ui/data-display/Heading";
import NotificationList from "@/features/notifications/user/NotificationList";

function Notifications() {
  return (
    <>
      <Heading as="h1">Notifications</Heading>
      <NotificationList />
    </>
  );
}

export default Notifications;
