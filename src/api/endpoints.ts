export const API_ENDPOINTS = {
  // User
  REGISTER: "/api/users/register",
  LOGIN: "/api/users/login",
  PROFILE: (upiId: string) => `/api/users/profile/${upiId}`,
  ALL_USERS: "/api/users/admin/all",

  // Wallet
  WALLET_BALANCE: (upiId: string) => `/api/wallet/${upiId}`,
  ADD_MONEY: "/api/wallet/add",

  // Transactions
  SEND_MONEY: "/api/transaction/send",
  TRANSACTION_HISTORY: (upiId: string) => `/api/transaction/history/${upiId}`,
} as const;
