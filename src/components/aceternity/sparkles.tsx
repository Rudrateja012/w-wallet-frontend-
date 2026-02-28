'use client'
import { useEffect, useState, useId } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Sparkle {
  id: string
  x: string
  y: string
  size: number
  delay: number
}

function generateSparkle(minSize: number, maxSize: number): Sparkle {
  return {
    id: Math.random().toString(36).substr(2, 9),
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    size: minSize + Math.random() * (maxSize - minSize) * 10,
    delay: Math.random() * 2,
  }
}

interface SparklesCoreProps {
  id?: string
  className?: string
  background?: string
  minSize?: number
  maxSize?: number
  particleCount?: number
  particleDensity?: number
  particleColor?: string
}

export function SparklesCore({
  id,
  className,
  background = 'transparent',
  minSize = 0.4,
  maxSize = 1,
  particleCount,
  particleDensity = 50,
  particleColor = '#22c55e',
}: SparklesCoreProps) {
  const generatedId = useId()
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  // Use particleCount if provided, otherwise use particleDensity
  const count = particleCount ?? particleDensity

  useEffect(() => {
    const newSparkles = Array.from({ length: count }, () => generateSparkle(minSize, maxSize))
    setSparkles(newSparkles)
  }, [count, minSize, maxSize])

  return (
    <div
      id={id || generatedId}
      className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}
      style={{ background }}
    >
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute rounded-full"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            width: sparkle.size,
            height: sparkle.size,
            backgroundColor: particleColor,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
