import styled from "styled-components";
import Table from "@/components/ui/data-display/Table";
import Modal from "@/components/ui/overlays/Modal";
import Menus from "@/components/ui/overlays/Menus";
import ConfirmDelete from "@/components/ui/overlays/ConfirmDelete";
import { HiTrash } from "react-icons/hi2";
import { useDeleteUser } from "@/features/users/useDeleteUser";

const Avatar = styled.img`
  display: block;
  width: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
`;

function UserRow({ user }) {
  const { isDeleting, deleteUser } = useDeleteUser();
  const { name, email, profilePic, role } = user;

  return (
    <Table.Row>
      <Avatar
        src={profilePic || "default-user.jpg"}
        alt={`Avatar of ${name}`}
      />
      <span>{name}</span>
      <span>{email}</span>
      <span>{role}</span>
      <td>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={user._id} />
            <Menus.List id={user._id}>
              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete user</Menus.Button>
              </Modal.Open>
            </Menus.List>
          </Menus.Menu>

          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName={`user ${name}`}
              disabled={isDeleting}
              onConfirm={() => deleteUser(user._id)}
            />
          </Modal.Window>
        </Modal>
      </td>
    </Table.Row>
  );
}

export default UserRow;
