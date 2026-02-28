import { QRScanner } from "@/components/scanner/qr-scanner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTransactions } from "@/hooks/use-transactions";
import { formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  IndianRupee,
  Loader2,
  QrCode,
  Send,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const sendMoneySchema = z.object({
  receiverUpi: z
    .string()
    .min(1, "Receiver UPI ID is required")
    .regex(/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/, "Invalid UPI ID format"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) >= 1,
      "Minimum amount is ₹1",
    )
    .refine((val) => Number(val) <= 100000, "Maximum amount is ₹1,00,000"),
});

type SendMoneyFormValues = z.infer<typeof sendMoneySchema>;

interface SendMoneyFormProps {
  selectedUpiId?: string;
}

export function SendMoneyForm({ selectedUpiId }: SendMoneyFormProps = {}) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [sentAmount, setSentAmount] = useState(0);
  const [receiverUpi, setReceiverUpi] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const { user } = useAuthStore();
  const { sendMoney, isSending } = useTransactions();

  const form = useForm<SendMoneyFormValues>({
    resolver: zodResolver(sendMoneySchema),
    defaultValues: {
      receiverUpi: "",
      amount: "",
    },
  });

  // Update form when selectedUpiId changes
  useEffect(() => {
    if (selectedUpiId) {
      form.setValue("receiverUpi", selectedUpiId, { shouldValidate: true });
    }
  }, [selectedUpiId, form]);

  const onSubmit = (data: SendMoneyFormValues) => {
    if (!user?.upiId) return;

    const amount = Number(data.amount);
    setSentAmount(amount);
    setReceiverUpi(data.receiverUpi);

    sendMoney(
      {
        senderUpi: user.upiId,
        receiverUpi: data.receiverUpi,
        amount: amount,
      },
      {
        onSuccess: (response) => {
          if (response.success) {
            setIsSuccess(true);
            setTimeout(() => {
              setIsSuccess(false);
              form.reset();
            }, 3000);
          }
        },
      },
    );
  };

  const handleQRScan = (upiId: string) => {
    form.setValue("receiverUpi", upiId);
    setShowScanner(false);
  };

  return (
    <>
      {showScanner && (
        <QRScanner
          onScan={handleQRScan}
          onClose={() => setShowScanner(false)}
        />
      )}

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
              transition={{ type: "spring", duration: 0.5 }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-green-500"
            >
              <CheckCircle2 className="h-12 w-12 text-white" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-center"
            >
              <h3 className="text-2xl font-bold text-green-600">
                {formatCurrency(sentAmount)}
              </h3>
              <p className="mt-2 text-lg font-medium">Payment Successful!</p>
              <p className="text-muted-foreground">Sent to {receiverUpi}</p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="receiverUpi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Receiver UPI ID</FormLabel>
                      <FormControl>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                              placeholder="example@upi"
                              className="pl-10"
                              {...field}
                            />
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => setShowScanner(true)}
                            className="shrink-0"
                          >
                            <QrCode className="h-4 w-4" />
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount</FormLabel>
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
                  {[100, 500, 1000, 2000].map((amount) => (
                    <Button
                      key={amount}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => form.setValue("amount", String(amount))}
                    >
                      ₹{amount}
                    </Button>
                  ))}
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base"
                  size="lg"
                  disabled={isSending}
                >
                  {isSending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Money
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
