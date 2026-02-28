import { QRCodeSVG } from 'qrcode.react'
import { Download, Copy, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { toast } from 'sonner'
import { truncateUpiId } from '@/lib/utils'

interface QRCodeCardProps {
  upiId: string
  name: string
}

export function QRCodeCard({ upiId, name }: QRCodeCardProps) {
  const [copied, setCopied] = useState(false)
  
  // Generate UPI payment URL
  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopied(true)
      toast.success('UPI ID copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy UPI ID')
    }
  }

  const handleDownload = () => {
    const canvas = document.getElementById('qr-code-canvas') as HTMLCanvasElement | null
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `${name.replace(/\s+/g, '-')}-qr-code.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <Card>
      <CardHeader className="text-center pb-3 md:pb-4 px-4 md:px-6">
        <CardTitle className="text-base md:text-lg">Your QR Code</CardTitle>
        <CardDescription className="text-xs md:text-sm">
          Scan this QR code to receive payments
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <div className="rounded-xl bg-white p-3 md:p-4 shadow-sm">
          <QRCodeSVG
            id="qr-code-svg"
            value={upiUrl}
            size={window.innerWidth < 768 ? 180 : 200}
            level="H"
            includeMargin
            imageSettings={{
              src: '/wallet-icon.png',
              height: 40,
              width: 40,
              excavate: true,
            }}
          />
          {/* Hidden canvas for download */}
          <canvas id="qr-code-canvas" style={{ display: 'none' }} />
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-muted px-3 md:px-4 py-2">
          <span className="text-xs md:text-sm font-medium truncate max-w-[200px] md:max-w-none" title={upiId}>{truncateUpiId(upiId, 15)}</span>
          <button
            onClick={handleCopy}
            className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            {copied ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="mr-2 h-3 w-3 md:h-4 md:w-4" />
            <span className="text-xs md:text-sm">Download</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
