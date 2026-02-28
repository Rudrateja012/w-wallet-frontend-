import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(
  amount: number,
  locale: string = 'en-IN',
  currency: string = 'INR'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }
  return new Intl.DateTimeFormat('en-IN', options ?? defaultOptions).format(
    new Date(date)
  )
}

export function maskUpiId(upiId: string): string {
  const [name, domain] = upiId.split('@')
  if (!name || !domain) return upiId
  const maskedName = name.slice(0, 2) + '***' + name.slice(-1)
  return `${maskedName}@${domain}`
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 3) + '...'
}

export function truncateUpiId(upiId: string, maxLength: number = 10): string {
  if (!upiId || upiId.length <= maxLength) return upiId
  return upiId.slice(0, maxLength) + '...'
}

export function generateAvatarFallback(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getTransactionTypeColor(
  senderUpi: string,
  currentUserUpi: string
): 'sent' | 'received' {
  return senderUpi === currentUserUpi ? 'sent' : 'received'
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
