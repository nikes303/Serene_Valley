// src/services/messageService.js

import apiClient from "./api";

// User-facing: Sends a message to the admin
// Corresponds to POST /api/messages
export const createMessage = async (messageData) => {
  const { data } = await apiClient.post("/messages", messageData);
  return data;
};

// Admin-facing: Gets all messages from users
// Corresponds to GET /api/messages
export const getMessages = async () => {
  const { data } = await apiClient.get("/messages");
  return data;
};

// Admin-facing: Deletes a message
// Corresponds to DELETE /api/messages/:id
export const deleteMessage = async (id) => {
  await apiClient.delete(`/messages/${id}`);
};
