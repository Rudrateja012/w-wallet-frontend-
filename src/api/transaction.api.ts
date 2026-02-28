import apiClient from './axios-instance'
import { API_ENDPOINTS } from './endpoints'
import type {
  ApiResponse,
  Transaction,
  SendMoneyRequest,
} from '@/types/api.types'

export const transactionApi = {
  sendMoney: async (data: SendMoneyRequest): Promise<ApiResponse<Transaction>> => {
    const response = await apiClient.post<ApiResponse<Transaction>>(
      API_ENDPOINTS.SEND_MONEY,
      data
    )
    return response.data
  },

  getHistory: async (upiId: string): Promise<ApiResponse<Transaction[]>> => {
    const response = await apiClient.get<ApiResponse<Transaction[]>>(
      API_ENDPOINTS.TRANSACTION_HISTORY(upiId)
    )
    return response.data
  },
}
