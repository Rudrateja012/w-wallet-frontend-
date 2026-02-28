import { motion } from 'framer-motion'
import { User, Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProfileInfo } from '@/components/profile/profile-info'
import { QRCodeCard } from '@/components/profile/qr-code-card'
import { useAuthStore } from '@/store/auth-store'

export default function ProfilePage() {
  const { user } = useAuthStore()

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

  if (!user) return null

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 md:space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 md:gap-3">
          <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg md:rounded-xl bg-primary/10">
            <User className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </div>
          Profile
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">
          Manage your account settings and preferences
        </p>
      </motion.div>

      {/* Content */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-10">
            <TabsTrigger value="profile" className="text-sm">
              <User className="h-4 w-4 mr-1.5" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-sm">
              <Settings className="h-4 w-4 mr-1.5" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-4">
            <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
              <ProfileInfo />
              <QRCodeCard upiId={user.upiId} name={user.name} />
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-4">
            <Card>
              <CardHeader className="px-4 md:px-6">
                <CardTitle className="text-base md:text-lg">Settings</CardTitle>
                <CardDescription className="text-sm">
                  Customize your app experience
                </CardDescription>
              </CardHeader>
              <CardContent className="px-4 md:px-6">
                <div className="flex flex-col items-center justify-center py-8 md:py-12 text-center">
                  <div className="rounded-full bg-muted p-4 md:p-6 mb-3 md:mb-4">
                    <Settings className="h-6 w-6 md:h-8 md:w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold">Coming Soon</h3>
                  <p className="text-muted-foreground mt-2">
                    Settings and preferences will be available in the next update.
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
