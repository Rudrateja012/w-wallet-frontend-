import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Wallet, QrCode, History, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/scan', icon: QrCode, label: 'Scan', highlight: true },
  { href: '/transactions/history', icon: History, label: 'History' },
  { href: '/profile', icon: User, label: 'Profile' },
]

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-around h-16 px-2 safe-area-inset-bottom">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.href}
              to={item.href}
              className="relative flex flex-col items-center justify-center flex-1 h-full"
            >
              {/* Highlight for Scan button */}
              {item.highlight ? (
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center justify-center"
                >
                  <div className="absolute -top-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-green-600 shadow-lg shadow-primary/50">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-[10px] font-medium mt-8 text-primary">
                    {item.label}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px] font-medium">
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-0 h-0.5 w-12 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.div>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
