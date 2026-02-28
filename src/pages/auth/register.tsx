import { motion } from 'framer-motion'
import { Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RegisterForm } from '@/components/auth/register-form'
import { BackgroundBeams } from '@/components/aceternity/background-beams'
import { SparklesCore } from '@/components/aceternity/sparkles'

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 px-4 py-6 md:py-8">
      {/* Background Effects */}
      <BackgroundBeams className="opacity-40" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <SparklesCore
          id="register-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={30}
          particleColor="#10b981"
          className="h-full w-full"
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-2xl border bg-card/95 backdrop-blur-sm p-6 md:p-8 shadow-2xl">
          {/* Logo */}
          <Link to="/" className="flex items-center justify-center gap-2 mb-6 md:mb-8">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl bg-primary">
              <Wallet className="h-6 w-6 md:h-7 md:w-7 text-primary-foreground" />
            </div>
            <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
              E-Wallet
            </span>
          </Link>

          {/* Header */}
          <div className="text-center mb-4 md:mb-6">
            <h1 className="text-xl md:text-2xl font-bold">Create an Account</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1 md:mt-2">
              Join E-Wallet to start sending money instantly
            </p>
          </div>

          {/* Form */}
          <RegisterForm />
        </div>
      </motion.div>
    </div>
  )
}
