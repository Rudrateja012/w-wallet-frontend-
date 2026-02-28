export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
}

export interface User {
  id: number
  name: string
  email: string
  phoneNumber: string
  upiId: string
  pin?: string
}

export interface Wallet {
  walletId: number
  upiId: string
  balance: number
}

export interface Transaction {
  transactionId: number
  senderUpi: string
  receiverUpi: string
  amount: number
  date: string
  status: 'SUCCESS' | 'FAILED' | 'PENDING'
}

// Request types
export interface UserRegistrationRequest {
  name: string
  phoneNumber: string
  upiId: string
  pin: string
}

export interface LoginRequest {
  phoneNumber: string
  pin: string
}

export interface AddMoneyRequest {
  upiId: string
  amount: number
}

export interface SendMoneyRequest {
  senderUpi: string
  receiverUpi: string
  amount: number
}
