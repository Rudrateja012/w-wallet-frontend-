import apiClient from './axios-instance'
import { API_ENDPOINTS } from './endpoints'
import type { ApiResponse, Wallet, AddMoneyRequest } from '@/types/api.types'

export const walletApi = {
  getBalance: async (upiId: string): Promise<ApiResponse<Wallet>> => {
    const response = await apiClient.get<ApiResponse<Wallet>>(
      API_ENDPOINTS.WALLET_BALANCE(upiId)
    )
    return response.data
  },

  addMoney: async (data: AddMoneyRequest): Promise<ApiResponse<Wallet>> => {
    const response = await apiClient.post<ApiResponse<Wallet>>(
      API_ENDPOINTS.ADD_MONEY,
      data
    )
    return response.data
  },
}
