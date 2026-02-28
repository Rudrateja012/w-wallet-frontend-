import { useAuthStore } from "@/store/auth-store";
import type { ApiResponse } from "@/types/api.types";
import axios, { AxiosError } from "axios";

// In production, use relative URL to go through Vercel's proxy (avoids mixed content issues)
// In development, use the full backend URL from environment variable
const API_BASE_URL = import.meta.env.PROD
  ? ""
  : import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 30000;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const { user } = useAuthStore.getState();

    // Add UPI ID header if user is logged in (for simple auth simulation)
    if (user?.upiId) {
      config.headers["X-User-UPI"] = user.upiId;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    // Extract error message from backend response
    const message =
      error.response?.data?.message || error.message || "An error occurred";

    // Handle unauthorized
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = "/login";
    }

    // Create enhanced error with backend message
    const enhancedError = new Error(message);
    enhancedError.name = getErrorName(error.response?.status);

    return Promise.reject(enhancedError);
  },
);

function getErrorName(status?: number): string {
  switch (status) {
    case 400:
      return "Bad Request";
    case 401:
      return "Unauthorized";
    case 404:
      return "Not Found";
    case 409:
      return "Conflict";
    case 500:
      return "Server Error";
    default:
      return "Error";
  }
}

export default apiClient;
