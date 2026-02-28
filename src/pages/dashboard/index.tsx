import { motion } from 'framer-motion'
import { BalanceCard } from '@/components/dashboard/balance-card'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { RecentTransactions } from '@/components/dashboard/recent-transactions'
import { ActivityChart } from '@/components/dashboard/activity-chart'
import { useAuthStore } from '@/store/auth-store'
import { TextGenerateEffect } from '@/components/aceternity/text-generate-effect'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'morning'
  if (hour < 17) return 'afternoon'
  return 'evening'
}

export default function DashboardPage() {
  const { user } = useAuthStore()

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 md:space-y-6 lg:space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <TextGenerateEffect
          words={`Good ${getGreeting()}, ${user?.name?.split(' ')[0] || 'User'}!`}
          className="text-2xl md:text-3xl lg:text-4xl"
        />
        <p className="text-sm md:text-base text-muted-foreground mt-2">
          Here's what's happening with your wallet today.
        </p>
      </motion.div>

      {/* Quick Actions - Show first on mobile */}
      <motion.div variants={itemVariants} className="md:hidden">
        <QuickActions />
      </motion.div>

      {/* Main Grid */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Balance Card - Spans 2 columns on large screens */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <BalanceCard />
        </motion.div>

        {/* Quick Actions - Hidden on mobile, shown in sidebar on desktop */}
        <motion.div variants={itemVariants} className="hidden md:block">
          <QuickActions />
        </motion.div>
      </div>

      {/* Charts and Transactions */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        <motion.div variants={itemVariants}>
          <ActivityChart />
        </motion.div>

        <motion.div variants={itemVariants}>
          <RecentTransactions />
        </motion.div>
      </div>
    </motion.div>
  )
}
