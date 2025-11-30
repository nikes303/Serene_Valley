import apiClient from "./api";

// 👇 THIS IS THE MISSING FUNCTION
// Fetches all cabins and can handle filters
export const getCabins = async (filters = {}) => {
  const { data } = await apiClient.get("/cabins", {
    params: filters, // Sends filters as URL query parameters
  });
  return data;
};

// This function gets a single cabin by its ID
export const getCabin = async (id) => {
  const { data } = await apiClient.get(`/cabins/${id}`);
  return data;
};

// This function deletes a cabin
export const deleteCabin = async (id) => {
  await apiClient.delete(`/cabins/${id}`);
};

// This function creates a new cabin
export const createCabin = async (cabinData) => {
  const { data } = await apiClient.post("/cabins", cabinData);
  return data;
};

// This function updates an existing cabin
export const updateCabin = async (id, cabinData) => {
  const { data } = await apiClient.put(`/cabins/${id}`, cabinData);
  return data;
};
export const getCabinBookedDates = async (id) => {
  const { data } = await apiClient.get(`/cabins/${id}/booked-dates`);
  return data;
};
