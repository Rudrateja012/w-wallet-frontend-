import type {
  ApiResponse,
  LoginRequest,
  User,
  UserRegistrationRequest,
} from "@/types/api.types";
import apiClient from "./axios-instance";
import { API_ENDPOINTS } from "./endpoints";

export const userApi = {
  register: async (
    data: UserRegistrationRequest,
  ): Promise<ApiResponse<User>> => {
    const response = await apiClient.post<ApiResponse<User>>(
      API_ENDPOINTS.REGISTER,
      data,
    );
    return response.data;
  },

  login: async (data: LoginRequest): Promise<ApiResponse<User>> => {
    const response = await apiClient.post<ApiResponse<User>>(
      API_ENDPOINTS.LOGIN,
      data,
    );
    return response.data;
  },

  getProfile: async (upiId: string): Promise<ApiResponse<User>> => {
    const response = await apiClient.get<ApiResponse<User>>(
      API_ENDPOINTS.PROFILE(upiId),
    );
    return response.data;
  },

  getAllUsers: async (): Promise<ApiResponse<User[]>> => {
    const response = await apiClient.get<ApiResponse<User[]>>(
      API_ENDPOINTS.ALL_USERS,
    );
    return response.data;
  },
};
