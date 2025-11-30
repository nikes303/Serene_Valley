import DashboardLayout from "@/features/analytics/admin/DashboardLayout";
import DashboardFilter from "@/features/analytics/admin/DashboardFilter";
import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";

function Dashboard() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Dashboard</Heading>
        <DashboardFilter />
      </Row>

      <DashboardLayout />
    </>
  );
}

export default Dashboard;
