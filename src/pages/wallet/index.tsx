import { motion } from 'framer-motion'
import { Wallet, IndianRupee, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AddMoneyForm } from '@/components/wallet/add-money-form'
import { useWallet } from '@/hooks/use-wallet'
import { useTransactions } from '@/hooks/use-transactions'
import { useAuthStore } from '@/store/auth-store'
import { formatCurrency } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

export default function WalletPage() {
  const { user } = useAuthStore()
  const { wallet, isLoading: isLoadingBalance } = useWallet()
  const { transactions, isLoading: isLoadingTransactions } = useTransactions()

  const balance = wallet?.balance ?? 0

  // Calculate stats
  const totalReceived = transactions
    .filter((t) => t.receiverUpi === user?.upiId && t.status === 'SUCCESS')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalSent = transactions
    .filter((t) => t.senderUpi === user?.upiId && t.status === 'SUCCESS')
    .reduce((sum, t) => sum + t.amount, 0)

  const stats = [
    {
      label: 'Total Received',
      value: totalReceived,
      icon: ArrowDownLeft,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Total Sent',
      value: totalSent,
      icon: ArrowUpRight,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      label: 'Transactions',
      value: transactions.length,
      icon: TrendingUp,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      isCount: true,
    },
  ]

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
            <Wallet className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </div>
          My Wallet
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Manage your wallet and add money
        </p>
      </motion.div>

      {/* Balance Card */}
      <motion.div variants={itemVariants}>
        <Card className="overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none" />
          <CardContent className="relative pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Available Balance
                </p>
                {isLoadingBalance ? (
                  <Skeleton className="h-10 w-40" />
                ) : (
                  <div className="flex items-center gap-1">
                    <IndianRupee className="h-8 w-8" />
                    <span className="text-4xl font-bold">
                      {balance?.toLocaleString('en-IN') || '0'}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Wallet className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6">
              <div className={`flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 md:h-6 md:w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
                {isLoadingTransactions ? (
                  <Skeleton className="h-5 md:h-6 w-16 md:w-20" />
                ) : (
                  <p className={`text-lg md:text-xl font-semibold ${stat.color}`}>
                    {stat.isCount ? stat.value : formatCurrency(stat.value)}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Add Money Section */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="add-money" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="add-money">Add Money</TabsTrigger>
            <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
          </TabsList>
          <TabsContent value="add-money" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Add Money to Wallet</CardTitle>
              </CardHeader>
              <CardContent>
                <AddMoneyForm />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="withdraw" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Withdraw to Bank</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-muted p-6 mb-4">
                    <TrendingDown className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold">Coming Soon</h3>
                  <p className="text-muted-foreground mt-2">
                    Bank withdrawal feature will be available soon.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
