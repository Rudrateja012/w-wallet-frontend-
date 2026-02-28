import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, IndianRupee, Loader2, CheckCircle2, CreditCard, Building2, Smartphone } from 'lucide-react'
import { useState } from 'react'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useWallet } from '@/hooks/use-wallet'
import { useAuthStore } from '@/store/auth-store'
import { cn } from '@/lib/utils'

const addMoneySchema = z.object({
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 1, 'Minimum amount is ₹1')
    .refine((val) => Number(val) <= 100000, 'Maximum amount is ₹1,00,000'),
})

type AddMoneyFormValues = z.infer<typeof addMoneySchema>

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: Smartphone, description: 'Pay via UPI' },
  { id: 'card', name: 'Debit/Credit Card', icon: CreditCard, description: 'Visa, Mastercard' },
  { id: 'netbanking', name: 'Net Banking', icon: Building2, description: 'All major banks' },
]

export function AddMoneyForm() {
  const [isSuccess, setIsSuccess] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState('upi')
  const { user } = useAuthStore()
  const { addMoney, isAddingMoney } = useWallet()

  const form = useForm<AddMoneyFormValues>({
    resolver: zodResolver(addMoneySchema),
    defaultValues: {
      amount: '',
    },
  })

  const onSubmit = (data: AddMoneyFormValues) => {
    if (!user?.upiId) return

    addMoney(
      {
        upiId: user.upiId,
        amount: Number(data.amount),
      },
      {
        onSuccess: () => {
          setIsSuccess(true)
          setTimeout(() => {
            setIsSuccess(false)
            form.reset()
          }, 2000)
        },
      }
    )
  }

  return (
    <AnimatePresence mode="wait">
      {isSuccess ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="flex flex-col items-center justify-center py-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500"
          >
            <CheckCircle2 className="h-10 w-10 text-white" />
          </motion.div>
          <h3 className="mt-4 text-xl font-semibold">Money Added!</h3>
          <p className="text-muted-foreground">Your wallet has been credited</p>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-6"
        >
          {/* Payment Methods */}
          <div>
            <label className="text-sm font-medium mb-3 block">Payment Method</label>
            <div className="grid gap-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={cn(
                    'flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-all',
                    selectedMethod === method.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-muted-foreground/50'
                  )}
                >
                  <div className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg',
                    selectedMethod === method.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  )}>
                    <method.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{method.name}</p>
                    <p className="text-xs text-muted-foreground">{method.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter Amount</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          type="number"
                          placeholder="0.00"
                          className="pl-10 text-2xl font-semibold h-14"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Quick Amount Buttons */}
              <div className="flex flex-wrap gap-2">
                {[100, 500, 1000, 2000, 5000].map((amount) => (
                  <Button
                    key={amount}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => form.setValue('amount', String(amount))}
                  >
                    ₹{amount.toLocaleString()}
                  </Button>
                ))}
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base"
                size="lg"
                disabled={isAddingMoney}
              >
                {isAddingMoney ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Money
                  </>
                )}
              </Button>
            </form>
          </Form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
