import { useState } from 'react'
import { motion } from 'framer-motion'
import { QrCode, ArrowLeft } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { QRScanner } from '@/components/scanner/qr-scanner'
import { SendMoneyForm } from '@/components/transactions/send-money-form'
import { useNavigate } from 'react-router-dom'

export default function ScanAndPayPage() {
  const [showScanner, setShowScanner] = useState(true)
  const [scannedUpi, setScannedUpi] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleScan = (upiId: string) => {
    setScannedUpi(upiId)
    setShowScanner(false)
  }

  const handleRescan = () => {
    setScannedUpi(null)
    setShowScanner(true)
  }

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

  return (
    <div className="min-h-full">
      {showScanner && (
        <QRScanner
          onScan={handleScan}
          onClose={() => navigate('/dashboard')}
        />
      )}

      {!showScanner && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Header */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                className="shrink-0"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-xl md:text-3xl font-bold flex items-center gap-2 md:gap-3">
                  <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-xl bg-primary/10">
                    <QrCode className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                  </div>
                  Scan & Pay
                </h1>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">
                  Scan QR code to send money instantly
                </p>
              </div>
            </div>
          </motion.div>

          {scannedUpi && (
            <motion.div variants={itemVariants} className="max-w-2xl">
              <Card>
                <CardHeader>
                  <CardTitle>Complete Payment</CardTitle>
                  <CardDescription>
                    Sending money to <strong>{scannedUpi}</strong>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SendMoneyForm initialUpiId={scannedUpi} />
                  <Button
                    variant="outline"
                    className="w-full mt-4"
                    onClick={handleRescan}
                  >
                    <QrCode className="mr-2 h-4 w-4" />
                    Scan Different QR Code
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  )
}
