import { z } from 'zod'

// Common patterns
const upiIdPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z]+$/
const phonePattern = /^[0-9]{10}$/
const pinPattern = /^[0-9]{4,6}$/

// Registration Schema
export const registrationSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  phoneNumber: z
    .string()
    .regex(phonePattern, 'Phone number must be exactly 10 digits'),
  upiId: z
    .string()
    .min(1, 'UPI ID is required')
    .regex(upiIdPattern, 'UPI ID must be in format: name@provider'),
  pin: z
    .string()
    .regex(pinPattern, 'PIN must be 4-6 digits'),
  confirmPin: z.string(),
}).refine((data) => data.pin === data.confirmPin, {
  message: 'PINs do not match',
  path: ['confirmPin'],
})

// Login Schema
export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .regex(phonePattern, 'Phone number must be exactly 10 digits'),
  pin: z.string().min(4, 'PIN is required'),
})

// Add Money Schema
export const addMoneySchema = z.object({
  amount: z
    .number()
    .min(1, 'Minimum amount is ₹1')
    .max(100000, 'Maximum amount is ₹1,00,000'),
})

// Send Money Schema
export const sendMoneySchema = z.object({
  receiverUpi: z
    .string()
    .min(1, 'Receiver UPI ID is required')
    .regex(upiIdPattern, 'Invalid UPI ID format'),
  amount: z
    .number()
    .min(1, 'Minimum amount is ₹1')
    .max(100000, 'Maximum amount is ₹1,00,000'),
})

// Type exports
export type RegistrationFormValues = z.infer<typeof registrationSchema>
export type LoginFormValues = z.infer<typeof loginSchema>
export type AddMoneyFormValues = z.infer<typeof addMoneySchema>
export type SendMoneyFormValues = z.infer<typeof sendMoneySchema>
