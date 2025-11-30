import Table from "@/components/ui/data-display/Table";
import Menus from "@/components/ui/overlays/Menus";
import Spinner from "@/components/ui/feedback/Spinner";
import Empty from "@/components/ui/data-display/Empty";
import AdminNotificationRow from "./AdminNotificationRow"; // Use the correct row component
import { useAdminNotifications } from "./useAdminNotifications"; // Use the correct hook

function AdminNotificationsTable() {
  // Fetch notifications using the renamed hook
  const { notifications, isLoading } = useAdminNotifications();

  if (isLoading) return <Spinner />;
  if (!notifications || !notifications.length)
    return <Empty resourceName="notifications" />;

  return (
    <Menus>
      {/* Update table columns for notifications */}
      <Table columns="1fr 3fr 1.5fr 0.5fr">
        <Table.Header>
          <div>Type</div>
          <div>Message</div>
          <div>Date</div>
          <div></div>
        </Table.Header>
        <Table.Body
          data={notifications}
          render={(notification) => (
            // Use the correct row component and pass the notification prop
            <AdminNotificationRow
              notification={notification}
              key={notification._id}
            />
          )}
        />
      </Table>
    </Menus>
  );
}

export default AdminNotificationsTable;
