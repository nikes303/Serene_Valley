import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
// 👇 Corrected Import: Import the renamed table component from the correct path
import AdminNotificationsTable from "@/features/notifications/admin/AdminNotificationsTable";

function AdminNotifications() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Notifications</Heading>
      </Row>
      {/* 👇 Use the correct table component */}
      <AdminNotificationsTable />
    </>
  );
}

export default AdminNotifications;
