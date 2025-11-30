// src/services/adminService.js

import apiClient from "./api";

// Corresponds to GET /api/users (as an admin)
export const getAllUsers = async () => {
  const { data } = await apiClient.get("/users");
  return data;
};

// Corresponds to DELETE /api/admin/users/:id
export const deleteUser = async (id) => {
  await apiClient.delete(`/admin/users/${id}`);
};

// Corresponds to POST /api/admin/users (to create a new admin)
export const createAdmin = async (adminData) => {
  const { data } = await apiClient.post("/admin/users", adminData);
  return data;
};
export const createBookingForUser = async (bookingData) => {
  const { data } = await apiClient.post("/bookings", bookingData);
  return data;
};
