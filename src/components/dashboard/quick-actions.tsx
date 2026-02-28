import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Send, Plus, History, QrCode } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const actions = [
  {
    title: 'Send Money',
    icon: Send,
    href: '/transactions/send',
    color: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20',
  },
  {
    title: 'Scan & Pay',
    icon: QrCode,
    href: '/scan',
    color: 'bg-orange-500/10 text-orange-500 hover:bg-orange-500/20',
  },
  {
    title: 'Add Money',
    icon: Plus,
    href: '/wallet',
    color: 'bg-green-500/10 text-green-500 hover:bg-green-500/20',
  },
  {
    title: 'History',
    icon: History,
    href: '/transactions/history',
    color: 'bg-purple-500/10 text-purple-500 hover:bg-purple-500/20',
  },
]

export function QuickActions() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
        <CardTitle className="text-base md:text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="px-4 md:px-6 pb-4">
        <div className="grid grid-cols-4 md:grid-cols-2 gap-2 md:gap-3">
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={action.href}
                className={cn(
                  'flex flex-col items-center justify-center rounded-lg md:rounded-xl p-2 md:p-4 transition-all active:scale-95',
                  action.color
                )}
              >
                <action.icon className="h-5 w-5 md:h-6 md:w-6" />
                <span className="mt-1 md:mt-2 text-[10px] md:text-xs font-medium text-center leading-tight">{action.title}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
