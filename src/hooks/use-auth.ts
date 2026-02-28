import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { userApi } from '@/api/user.api'
import { useAuthStore } from '@/store/auth-store'
import type { UserRegistrationRequest, LoginRequest } from '@/types/api.types'

export function useAuth() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { setUser, logout: storeLogout, user, isAuthenticated } = useAuthStore()

  const registerMutation = useMutation({
    mutationFn: (data: UserRegistrationRequest) => userApi.register(data),
    onSuccess: (response) => {
      if (response.success && response.data) {
        setUser(response.data)
        toast.success('Account created successfully!', {
          description: 'Welcome to E-Wallet',
        })
        navigate('/dashboard')
      } else {
        toast.error(response.message)
      }
    },
    onError: (error: Error) => {
      toast.error('Registration failed', {
        description: error.message,
      })
    },
  })

  const loginMutation = useMutation({
    mutationFn: (data: LoginRequest) => userApi.login(data),
    onSuccess: (response) => {
      if (response.success && response.data) {
        setUser(response.data)
        toast.success('Welcome back!', {
          description: `Logged in as ${response.data.name}`,
        })
        navigate('/dashboard')
      } else {
        toast.error(response.message)
      }
    },
    onError: (error: Error) => {
      toast.error('Login failed', {
        description: error.message,
      })
    },
  })

  const logout = () => {
    storeLogout()
    queryClient.clear()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  return {
    user,
    isAuthenticated,
    register: registerMutation.mutate,
    login: loginMutation.mutate,
    logout,
    isRegistering: registerMutation.isPending,
    isLoggingIn: loginMutation.isPending,
  }
}
