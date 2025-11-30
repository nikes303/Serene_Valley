import Heading from "@/components/ui/data-display/Heading";
import Row from "@/components/ui/layout/Row";
import UsersTable from "@/features/users/UsersTable";
import AddUser from "@/features/users/AddUser";

function AdminUsers() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All Users</Heading>
        <AddUser />
      </Row>

      <Row>
        <UsersTable />
      </Row>
    </>
  );
}

export default AdminUsers;
