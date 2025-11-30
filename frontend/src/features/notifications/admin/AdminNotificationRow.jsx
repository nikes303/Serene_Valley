import styled from "styled-components";
import { formatDistanceToNow } from "date-fns";
import Table from "@/components/ui/data-display/Table";
import Modal from "@/components/ui/overlays/Modal";
import Menus from "@/components/ui/overlays/Menus";
import ConfirmDelete from "@/components/ui/overlays/ConfirmDelete";
import Tag from "@/components/ui/data-display/Tag"; // Import Tag for read status

import { HiTrash, HiCheckCircle } from "react-icons/hi2";
import { useMarkAsRead } from "@/features/notifications/useMarkAsRead"; // Assuming this is the correct path for the user's hook
import { useDeleteNotification } from "./useDeleteNotification"; // You will need to create this hook

const Message = styled.span`
  font-size: 1.4rem;
  color: var(--color-grey-600);
`;

const Date = styled.span`
  font-size: 1.2rem;
  color: var(--color-grey-500);
`;

function AdminNotificationRow({ notification }) {
  const { isDeleting, deleteNotification } = useDeleteNotification();
  const { markAsRead, isLoading: isMarkingRead } = useMarkAsRead();
  const { _id: notificationId, message, createdAt, read, type } = notification;

  // Determine tag color based on notification type
  const tagType =
    type === "success"
      ? "green"
      : type === "error"
      ? "red"
      : type === "booking_update"
      ? "blue"
      : "silver";

  return (
    <Table.Row>
      <Tag type={tagType}>{type.replace("_", " ")}</Tag>
      <Message>{message}</Message>
      <Date>
        {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
      </Date>
      <td>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={notificationId} />
            <Menus.List id={notificationId}>
              {!read && (
                <Menus.Button
                  icon={<HiCheckCircle />}
                  onClick={() => markAsRead(notificationId)}
                  disabled={isMarkingRead}
                >
                  Mark as read
                </Menus.Button>
              )}
              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>
          </Menus.Menu>

          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName="notification"
              disabled={isDeleting}
              onConfirm={() => deleteNotification(notificationId)}
            />
          </Modal.Window>
        </Modal>
      </td>
    </Table.Row>
  );
}

export default AdminNotificationRow;
