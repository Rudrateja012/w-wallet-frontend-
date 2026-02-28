import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { walletApi } from '@/api/wallet.api'
import { useAuthStore } from '@/store/auth-store'
import { toast } from 'sonner'
import type { AddMoneyRequest } from '@/types/api.types'

export function useWallet() {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()

  const walletQuery = useQuery({
    queryKey: ['wallet', user?.upiId],
    queryFn: () => walletApi.getBalance(user!.upiId),
    enabled: !!user?.upiId,
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
  })

  const addMoneyMutation = useMutation({
    mutationFn: (data: AddMoneyRequest) => walletApi.addMoney(data),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ['wallet', user?.upiId] })
        toast.success('Money added successfully!', {
          description: `Your wallet has been credited.`,
        })
      } else {
        toast.error(response.message || 'Failed to add money')
      }
    },
    onError: (error: Error) => {
      toast.error('Failed to add money', {
        description: error.message,
      })
    },
  })

  return {
    wallet: walletQuery.data?.data,
    isLoading: walletQuery.isLoading,
    isError: walletQuery.isError,
    error: walletQuery.error,
    addMoney: addMoneyMutation.mutate,
    isAddingMoney: addMoneyMutation.isPending,
    refetch: walletQuery.refetch,
  }
}
