import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { History, Search, Filter, ArrowDownLeft, ArrowUpRight, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { TransactionList } from '@/components/transactions/transaction-list'
import { useTransactions } from '@/hooks/use-transactions'
import { useAuthStore } from '@/store/auth-store'
import { formatCurrency } from '@/lib/utils'

type FilterType = 'all' | 'sent' | 'received'

export default function HistoryPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterType>('all')
  const { user } = useAuthStore()
  const { transactions, isLoading } = useTransactions()

  const filteredTransactions = useMemo(() => {
    let result = transactions

    // Apply type filter
    if (filter === 'sent') {
      result = result.filter((t) => t.senderUpi === user?.upiId)
    } else if (filter === 'received') {
      result = result.filter((t) => t.receiverUpi === user?.upiId)
    }

    // Apply search
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (t) =>
          t.senderUpi.toLowerCase().includes(searchLower) ||
          t.receiverUpi.toLowerCase().includes(searchLower)
      )
    }

    return result
  }, [transactions, filter, search, user?.upiId])

  // Calculate summary stats
  const totalSent = transactions
    .filter((t) => t.senderUpi === user?.upiId && t.status === 'SUCCESS')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalReceived = transactions
    .filter((t) => t.receiverUpi === user?.upiId && t.status === 'SUCCESS')
    .reduce((sum, t) => sum + t.amount, 0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 md:gap-3">
          <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-xl bg-primary/10">
            <History className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </div>
          Transaction History
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          View all your past transactions
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-blue-500/10">
              <Calendar className="h-5 w-5 md:h-6 md:w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">Total Transactions</p>
              <p className="text-xl md:text-2xl font-bold">{transactions.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-green-500/10">
              <ArrowDownLeft className="h-5 w-5 md:h-6 md:w-6 text-green-500" />
            </div>
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">Total Received</p>
              <p className="text-lg md:text-2xl font-bold text-green-500">
                {formatCurrency(totalReceived)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-red-500/10">
              <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6 text-red-500" />
            </div>
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">Total Sent</p>
              <p className="text-lg md:text-2xl font-bold text-red-500">
                {formatCurrency(totalSent)}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by UPI ID..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select
                value={filter}
                onValueChange={(value: FilterType) => setFilter(value)}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Transactions</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="received">Received</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transaction List */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>All Transactions</CardTitle>
            <CardDescription>
              {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TransactionList
              transactions={filteredTransactions}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
