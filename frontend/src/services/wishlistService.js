// src/services/wishlistService.js

import apiClient from "./api";

// Corresponds to GET /api/wishlist
export const getWishlist = async () => {
  const { data } = await apiClient.get("/wishlist");
  return data;
};

// Corresponds to POST /api/wishlist
export const addToWishlist = async (cabinId) => {
  const { data } = await apiClient.post("/wishlist", { cabinId });
  return data;
};

// Corresponds to DELETE /api/wishlist/:cabinId
export const removeFromWishlist = async (cabinId) => {
  await apiClient.delete(`/wishlist/${cabinId}`);
};
