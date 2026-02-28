import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ArrowDownLeft, ArrowUpRight, ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { transactionApi } from '@/api/transaction.api'
import { useAuthStore } from '@/store/auth-store'
import { formatCurrency, formatDate, truncateUpiId } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function RecentTransactions() {
  const { user } = useAuthStore()

  const { data, isLoading } = useQuery({
    queryKey: ['transactions', user?.upiId],
    queryFn: () => transactionApi.getHistory(user!.upiId),
    enabled: !!user?.upiId,
  })

  const transactions = data?.data?.slice(0, 5) ?? []

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2 md:pb-3 px-4 md:px-6">
        <CardTitle className="text-base md:text-lg">Recent Transactions</CardTitle>
        <Button variant="ghost" size="sm" asChild className="h-8 px-2">
          <Link to="/transactions/history" className="text-xs">
            View All <ChevronRight className="ml-1 h-3 w-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="px-4 md:px-6 pb-4">
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-muted-foreground">No transactions yet</p>
            <Button variant="link" asChild className="mt-2">
              <Link to="/transactions/send">Make your first transfer</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-2 md:space-y-4">
            {transactions.map((tx) => {
              const isSent = tx.senderUpi === user?.upiId
              return (
                <div
                  key={tx.transactionId}
                  className="flex items-center gap-3 md:gap-4 rounded-lg p-2 transition-colors hover:bg-muted/50 active:bg-muted/50"
                >
                  <div
                    className={cn(
                      'flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full shrink-0',
                      isSent
                        ? 'bg-red-500/10 text-red-500'
                        : 'bg-green-500/10 text-green-500'
                    )}
                  >
                    {isSent ? (
                      <ArrowUpRight className="h-4 w-4 md:h-5 md:w-5" />
                    ) : (
                      <ArrowDownLeft className="h-4 w-4 md:h-5 md:w-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base font-medium truncate" title={isSent ? tx.receiverUpi : tx.senderUpi}>
                      {truncateUpiId(isSent ? tx.receiverUpi : tx.senderUpi)}
                    </p>
                    <p className="text-[10px] md:text-xs text-muted-foreground">
                      {formatDate(tx.date)}
                    </p>
                  </div>
                  <p
                    className={cn(
                      'text-sm md:text-base font-semibold shrink-0',
                      isSent ? 'text-red-500' : 'text-green-500'
                    )}
                  >
                    {isSent ? '-' : '+'}
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
