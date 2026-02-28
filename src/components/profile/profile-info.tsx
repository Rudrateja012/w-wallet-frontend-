import { Mail, Phone, CreditCard, Calendar, LogOut, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuthStore } from '@/store/auth-store'
import { formatDate, truncateUpiId } from '@/lib/utils'

export function ProfileInfo() {
  const { user, logout } = useAuthStore()

  if (!user) return null

  const infoItems = [
    { icon: Mail, label: 'Email', value: user.email },
    { icon: Phone, label: 'Phone', value: user.phoneNumber },
    { icon: CreditCard, label: 'UPI ID', value: truncateUpiId(user.upiId, 15), fullValue: user.upiId },
    { icon: Calendar, label: 'Member Since', value: formatDate(new Date().toISOString()) },
  ]

  return (
    <Card>
      <CardHeader className="pb-3 md:pb-4 px-4 md:px-6">
        <CardTitle className="text-base md:text-lg">Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 md:space-y-6 px-4 md:px-6 pb-4 md:pb-6">
        {/* Profile Header */}
        <div className="flex items-center gap-3 md:gap-4">
          <Avatar className="h-16 w-16 md:h-20 md:w-20">
            <AvatarFallback className="text-xl md:text-2xl bg-primary text-primary-foreground">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg md:text-xl font-semibold">{user.name}</h2>
            <p className="text-sm md:text-base text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <Separator />

        {/* Info Items */}
        <div className="space-y-3 md:space-y-4">
          {infoItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between rounded-lg border p-3 md:p-4 gap-2"
            >
              <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                <div className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-lg bg-muted shrink-0">
                  <item.icon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground">{item.label}</p>
                  <p className="text-sm md:text-base font-medium truncate" title={'fullValue' in item ? item.fullValue : item.value}>{item.value}</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground shrink-0" />
            </motion.div>
          ))}
        </div>

        <Separator />

        {/* Logout Button */}
        <Button
          variant="destructive"
          className="w-full"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </CardContent>
    </Card>
  )
}
