// src/services/bookingService.js

import apiClient from "./api";

export const createBooking = async (bookingData) => {
  console.log("Creating booking with data:", bookingData);

  try {
    const { data } = await apiClient.post("/bookings", bookingData);
    console.log("Booking created successfully:", data);
    return data;
  } catch (error) {
    console.error("Booking creation failed:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    throw error;
  }
};
// Corresponds to GET /api/bookings with query params
// Your backend controller needs to handle these params for filtering/sorting
// In bookingService.js - Update getBookings function
export const getBookings = async ({ filter, sortBy, page }) => {
  const params = {};

  // Add filter if exists
  if (filter && filter.field && filter.value) {
    params[filter.field] = filter.value;
  }

  // Add sorting if exists
  if (sortBy && sortBy.field) {
    params.sort = `${sortBy.direction === "desc" ? "-" : ""}${sortBy.field}`;
  }

  // Add pagination
  if (page) {
    params.page = page;
  }

  console.log("Fetching bookings with params:", params);

  const { data } = await apiClient.get("/bookings", { params });
  return data;
};

// Corresponds to GET /api/bookings/:id
export const getBooking = async (id) => {
  const { data } = await apiClient.get(`/bookings/${id}`);
  return data;
};

// Corresponds to PATCH /api/bookings/:id/status
export const updateBookingStatus = async (id, statusData) => {
  const { data } = await apiClient.patch(`/bookings/${id}/status`, statusData);
  return data;
};

// Corresponds to DELETE /api/bookings/:id
export const deleteBooking = async (id) => {
  await apiClient.delete(`/bookings/${id}`);
};

// These functions are for the dashboard and require new backend endpoints.
// Example: GET /api/analytics/bookings-after-date?date=...
export const getBookingsAfterDate = async (date) => {
  const { data } = await apiClient.get("/analytics/bookings-after-date", {
    params: { date },
  });
  return data;
};

// Example: GET /api/analytics/today-activity
export const getTodayActivity = async () => {
  const { data } = await apiClient.get("/analytics/today-activity");
  return data;
};
export const getStaysAfterDate = async (date) => {
  const { data } = await apiClient.get("/analytics/stays-after-date", {
    params: { date },
  });
  return data;
};
export const getMyBookings = async () => {
  const { data } = await apiClient.get("/bookings/my-bookings");
  return data;
};
export const cancelBooking = async (bookingId) => {
  const { data } = await apiClient.patch(`/bookings/${bookingId}/cancel`);
  return data;
};
