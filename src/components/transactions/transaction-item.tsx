import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { formatCurrency, formatDate, truncateUpiId } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Transaction } from '@/types/api.types'

interface TransactionItemProps {
  transaction: Transaction
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const { user } = useAuthStore()
  const isSent = transaction.senderUpi === user?.upiId

  return (
    <div className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50">
      <div
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-full',
          isSent
            ? 'bg-red-500/10 text-red-500'
            : 'bg-green-500/10 text-green-500'
        )}
      >
        {isSent ? (
          <ArrowUpRight className="h-6 w-6" />
        ) : (
          <ArrowDownLeft className="h-6 w-6" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-medium truncate flex-1 min-w-0" title={isSent ? transaction.receiverUpi : transaction.senderUpi}>
            {truncateUpiId(isSent ? transaction.receiverUpi : transaction.senderUpi)}
          </p>
          <p
            className={cn(
              'font-semibold',
              isSent ? 'text-red-500' : 'text-green-500'
            )}
          >
            {isSent ? '-' : '+'}
            {formatCurrency(transaction.amount)}
          </p>
        </div>
        <div className="flex items-center justify-between mt-1">
          <p className="text-sm text-muted-foreground">
            {formatDate(transaction.date)}
          </p>
          <span
            className={cn(
              'text-xs px-2 py-0.5 rounded-full',
              transaction.status === 'SUCCESS'
                ? 'bg-green-500/10 text-green-600'
                : transaction.status === 'PENDING'
                ? 'bg-yellow-500/10 text-yellow-600'
                : 'bg-red-500/10 text-red-600'
            )}
          >
            {transaction.status}
          </span>
        </div>
      </div>
    </div>
  )
}
