import DashboardLayout from "@/features/analytics/admin/DashboardLayout";
import DashboardFilter from "@/features/analytics/admin/DashboardFilter";
import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";

function AdminDashboard() {
  return (
    <>
      {/* This row contains the main title and the date filter */}
      <Row type="horizontal">
        <Heading as="h1">Dashboard</Heading>
        <DashboardFilter />
      </Row>

      {/* This component handles fetching all data and displaying the stats and charts */}
      <DashboardLayout />
    </>
  );
}

export default AdminDashboard;
