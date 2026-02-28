import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { transactionApi } from '@/api/transaction.api'
import { useAuthStore } from '@/store/auth-store'
import { toast } from 'sonner'
import type { SendMoneyRequest } from '@/types/api.types'

export function useTransactions() {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()

  const historyQuery = useQuery({
    queryKey: ['transactions', user?.upiId],
    queryFn: () => transactionApi.getHistory(user!.upiId),
    enabled: !!user?.upiId,
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
  })

  const sendMoneyMutation = useMutation({
    mutationFn: (data: SendMoneyRequest) => transactionApi.sendMoney(data),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ['wallet', user?.upiId] })
        queryClient.invalidateQueries({ queryKey: ['transactions', user?.upiId] })
        toast.success('Money sent successfully!')
      } else {
        toast.error(response.message || 'Transfer failed')
      }
    },
    onError: (error: Error) => {
      toast.error('Transfer failed', {
        description: error.message,
      })
    },
  })

  return {
    transactions: historyQuery.data?.data ?? [],
    isLoading: historyQuery.isLoading,
    isError: historyQuery.isError,
    error: historyQuery.error,
    sendMoney: sendMoneyMutation.mutate,
    isSending: sendMoneyMutation.isPending,
    refetch: historyQuery.refetch,
  }
}
