// src/services/settingsService.js

import apiClient from "./api";

// Corresponds to GET /api/settings
export const getSettings = async () => {
  const { data } = await apiClient.get("/settings");
  return data;
};

// Corresponds to PUT /api/settings
export const updateSettings = async (newSettings) => {
  const { data } = await apiClient.put("/settings", newSettings);
  return data;
};
