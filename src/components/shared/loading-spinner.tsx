import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  className?: string
  fullScreen?: boolean
}

export function LoadingSpinner({ className, fullScreen }: LoadingSpinnerProps) {
  if (fullScreen) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className={cn("h-8 w-8 animate-spin text-primary", className)} />
      </div>
    )
  }

  return <Loader2 className={cn("h-4 w-4 animate-spin", className)} />
}
