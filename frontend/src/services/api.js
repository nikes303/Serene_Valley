// src/services/api.js
import axios from "axios";
export const API_URL = "http://localhost:5001/api";
const apiClient = axios.create({
  baseURL: "http://localhost:5001/api", // adjust if needed
});

// Add interceptor to include JWT token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or sessionStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
