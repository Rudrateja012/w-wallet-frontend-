'use client'
import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MovingBorderProps {
  children: React.ReactNode
  duration?: number
  rx?: string
  ry?: string
  className?: string
  containerClassName?: string
  borderClassName?: string
  as?: React.ElementType
}

export function MovingBorder({
  children,
  duration = 2000,
  rx = '30%',
  ry = '30%',
  className,
  containerClassName,
  borderClassName,
  as: Component = 'div',
  ...props
}: MovingBorderProps & React.HTMLAttributes<HTMLElement>) {
  const pathRef = useRef<SVGRectElement>(null)
  const progress = useMotionValue<number>(0)

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength()
    if (length) {
      const pxPerMs = length / duration
      progress.set((time * pxPerMs) % length)
    }
  })

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).x ?? 0)
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).y ?? 0)
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`

  return (
    <Component
      className={cn(
        'relative h-fit w-fit overflow-hidden bg-transparent p-[1px] rounded-lg',
        containerClassName
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <svg
          className="absolute h-full w-full"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            ref={pathRef}
            fill="none"
            width="100%"
            height="100%"
            rx={rx}
            ry={ry}
          />
        </svg>
        <motion.div
          style={{ transform }}
          className={cn(
            'absolute h-20 w-20 bg-[radial-gradient(#22c55e_40%,transparent_60%)] opacity-80',
            borderClassName
          )}
        />
      </div>
      <div
        className={cn(
          'relative flex items-center justify-center rounded-[inherit] bg-background',
          className
        )}
      >
        {children}
      </div>
    </Component>
  )
}
