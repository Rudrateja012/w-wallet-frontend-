import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Wallet } from 'lucide-react'
import { LoginForm } from '@/components/auth/login-form'
import { BackgroundBeams } from '@/components/aceternity/background-beams'
import { SparklesCore } from '@/components/aceternity/sparkles'

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-green-950/20" />
      <BackgroundBeams className="opacity-40" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <SparklesCore
          id="login-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={30}
          particleColor="#22c55e"
          className="h-full w-full"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-6 md:mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/25"
          >
            <Wallet className="h-7 w-7 md:h-8 md:w-8 text-white" />
          </motion.div>
          <h1 className="mt-3 md:mt-4 text-2xl md:text-3xl font-bold">Welcome Back</h1>
          <p className="mt-1 md:mt-2 text-sm md:text-base text-muted-foreground">
            Sign in to your E-Wallet account
          </p>
        </div>

        {/* Login Form Card */}
        <div className="glass-card rounded-2xl p-6 md:p-8 bg-card border shadow-xl">
          <LoginForm />

          <div className="mt-6 text-center text-xs md:text-sm">
            <span className="text-muted-foreground">
              Don't have an account?{' '}
            </span>
            <Link
              to="/register"
              className="font-medium text-primary hover:underline"
            >
              Sign up
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
