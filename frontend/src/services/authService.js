// src/services/authService.js - FIXED
import apiClient from "./api";

export const loginUser = async (credentials) => {
  const { data } = await apiClient.post("/auth/login", credentials);
  return data;
};

export const registerUser = async (userData) => {
  const { data } = await apiClient.post("/auth/register", userData);
  return data;
};

export const getCurrentUser = async () => {
  try {
    const { data } = await apiClient.get("/users/me");
    return data;
  } catch (error) {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
    }
    throw error;
  }
};

export const updateCurrentUser = async (updateData) => {
  // Check if we have a file to upload
  if (updateData.profilePic instanceof File) {
    // Use FormData for file upload
    const formData = new FormData();
    formData.append("name", updateData.name);
    formData.append("profilePic", updateData.profilePic);

    const { data } = await apiClient.put("/users/me", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  } else {
    // Regular JSON update (no file)
    const { data } = await apiClient.put("/users/me", updateData);
    return data;
  }
};
