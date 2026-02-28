import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Eye, EyeOff, TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Spotlight } from '@/components/aceternity/spotlight'
import { walletApi } from '@/api/wallet.api'
import { useAuthStore } from '@/store/auth-store'
import { formatCurrency } from '@/lib/utils'

export function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true)
  const { user } = useAuthStore()

  const { data, isLoading } = useQuery({
    queryKey: ['wallet', user?.upiId],
    queryFn: () => walletApi.getBalance(user!.upiId),
    enabled: !!user?.upiId,
  })

  const balance = data?.data?.balance ?? 0

  return (
    <Spotlight
      spotlightColor="rgba(34, 197, 94, 0.15)"
      className="rounded-2xl"
    >
      <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 text-white shadow-xl shadow-green-500/20">
        {/* Decorative Elements */}
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-black/10 blur-2xl" />

        <CardContent className="relative p-6 md:p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs md:text-sm font-medium text-white/80">Total Balance</p>
              <div className="mt-2 flex items-center gap-2 md:gap-3">
                {isLoading ? (
                  <Skeleton className="h-8 md:h-10 w-32 md:w-40 bg-white/20" />
                ) : (
                  <motion.h2
                    key={showBalance ? 'visible' : 'hidden'}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl md:text-3xl lg:text-4xl font-bold"
                  >
                    {showBalance ? formatCurrency(balance) : '₹ ••••••'}
                  </motion.h2>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 md:h-8 md:w-8 text-white/80 hover:bg-white/10 hover:text-white"
                  onClick={() => setShowBalance(!showBalance)}
                >
                  {showBalance ? (
                    <EyeOff className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  ) : (
                    <Eye className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Wallet className="h-6 w-6 md:h-8 md:w-8" />
            </div>
          </div>

          {/* UPI ID */}
          <div className="mt-4 md:mt-6 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 md:px-4 md:py-2 backdrop-blur-sm overflow-hidden">
            <span className="text-xs md:text-sm text-white/70 shrink-0">UPI ID:</span>
            <span className="text-xs md:text-sm font-medium truncate flex-1 min-w-0" title={user?.upiId}>{user?.upiId}</span>
          </div>

          {/* Stats */}
          <div className="mt-4 md:mt-6 grid grid-cols-2 gap-3 md:gap-4">
            <div className="rounded-lg bg-white/10 p-2.5 md:p-3 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 md:gap-2">
                <TrendingUp className="h-3.5 w-3.5 md:h-4 md:w-4 text-green-300" />
                <span className="text-[10px] md:text-xs text-white/70">This Month</span>
              </div>
              <p className="mt-1 text-sm md:text-base font-semibold">+{formatCurrency(2500)}</p>
            </div>
            <div className="rounded-lg bg-white/10 p-2.5 md:p-3 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 md:gap-2">
                <TrendingDown className="h-3.5 w-3.5 md:h-4 md:w-4 text-red-300" />
                <span className="text-[10px] md:text-xs text-white/70">Spent</span>
              </div>
              <p className="mt-1 text-sm md:text-base font-semibold">-{formatCurrency(1200)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Spotlight>
  )
}
