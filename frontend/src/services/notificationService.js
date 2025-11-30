// src/services/notificationService.js

import apiClient from "./api";

// Corresponds to GET /api/notifications
export const getNotifications = async () => {
  const { data } = await apiClient.get("/notifications");
  return data;
};

// Corresponds to PATCH /api/notifications/:id
export const markAsRead = async (id) => {
  const { data } = await apiClient.patch(`/notifications/${id}`, {
    read: true,
  });
  return data;
};
export const deleteNotification = async (id) => {
  await apiClient.delete(`/notifications/${id}`);
};
