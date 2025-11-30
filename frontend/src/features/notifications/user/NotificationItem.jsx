import styled from "styled-components";
import { useNotifications } from "@/features/notifications//user/useNotifications";
import NotificationItem from "@/features/notifications/user/NotificationItem";
import Spinner from "@/components/ui/feedback/Spinner";
import Empty from "@/components/ui/data-display/Empty";

const List = styled.ul`
  list-style: none;
`;

function NotificationList() {
  const { notifications, isLoading } = useNotifications();

  if (isLoading) return <Spinner />;
  if (!notifications || !notifications.length)
    return <Empty resourceName="notifications" />;

  return (
    <List>
      {notifications.map((notification) => (
        <NotificationItem key={notification._id} notification={notification} />
      ))}
    </List>
  );
}

export default NotificationList;
