import Table from "@/components/ui/data-display/Table";
import Menus from "@/components/ui/overlays/Menus";
import Spinner from "@/components/ui/feedback/Spinner";
import Empty from "@/components/ui/data-display/Empty";
import UserRow from "@/features/users/UserRow";
import { useUsers } from "@/features/users/useUsers";

function UsersTable() {
  const { users, isLoading } = useUsers();

  if (isLoading) return <Spinner />;
  if (!users.length) return <Empty resourceName="users" />;

  return (
    <Menus>
      <Table columns="0.5fr 1.5fr 2fr 1fr 1fr">
        <Table.Header>
          <div>Avatar</div>
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={users}
          render={(user) => <UserRow user={user} key={user._id} />}
        />
      </Table>
    </Menus>
  );
}

export default UsersTable;
