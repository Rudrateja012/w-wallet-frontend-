import { useEffect, useRef, useState, useCallback } from 'react'
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode'
import { Camera, X, Loader2, FlashlightOff, Flashlight, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

interface QRScannerProps {
  onScan: (data: string) => void
  onClose: () => void
}

export function QRScanner({ onScan, onClose }: QRScannerProps) {
  const [isStarting, setIsStarting] = useState(true)
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'checking'>('checking')
  const [error, setError] = useState<string | null>(null)
  const [torchOn, setTorchOn] = useState(false)
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const hasScannedRef = useRef(false)
  const qrCodeRegionId = 'qr-reader'

  const stopScanner = useCallback(async () => {
    if (scannerRef.current) {
      try {
        const state = scannerRef.current.getState()
        if (state === Html5QrcodeScannerState.SCANNING) {
          await scannerRef.current.stop()
        }
        scannerRef.current.clear()
      } catch (err) {
        console.error('Error stopping scanner:', err)
      }
      scannerRef.current = null
    }
  }, [])

  // Check if HTTPS or localhost (required for camera)
  const isSecureContext = window.isSecureContext || 
    window.location.protocol === 'https:' || 
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'

  // Request camera permission explicitly
  const requestCameraPermission = async () => {
    try {
      setPermissionState('checking')
      setError(null)
      
      // Check if we're in a secure context
      if (!isSecureContext) {
        setError('Camera access requires HTTPS. Please use a secure connection.')
        setPermissionState('denied')
        return false
      }

      // Check if mediaDevices API is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('Camera API not supported on this browser.')
        setPermissionState('denied')
        return false
      }

      // Request camera permission
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      
      // Stop the stream immediately - we just needed permission
      stream.getTracks().forEach(track => track.stop())
      
      setPermissionState('granted')
      return true
    } catch (err: unknown) {
      console.error('Camera permission error:', err)
      const errorName = err instanceof Error ? (err as DOMException).name : 'Unknown'
      
      if (errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError') {
        setError('Camera permission denied. Please allow camera access in your browser settings and try again.')
        setPermissionState('denied')
      } else if (errorName === 'NotFoundError' || errorName === 'DevicesNotFoundError') {
        setError('No camera found on this device.')
        setPermissionState('denied')
      } else if (errorName === 'NotReadableError' || errorName === 'TrackStartError') {
        setError('Camera is in use by another application.')
        setPermissionState('denied')
      } else if (errorName === 'OverconstrainedError') {
        setError('Camera constraints not satisfied. Try again.')
        setPermissionState('denied')
      } else {
        setError(`Camera error: ${err instanceof Error ? err.message : 'Unknown error'}`)
        setPermissionState('denied')
      }
      return false
    }
  }

  const startScanner = useCallback(async () => {
    // Wait for DOM element to be ready
    await new Promise(resolve => setTimeout(resolve, 200))

    try {
      setIsStarting(true)
      setError(null)
      
      const html5QrCode = new Html5Qrcode(qrCodeRegionId)
      scannerRef.current = html5QrCode

      // Calculate QR box size based on viewport
      const viewportWidth = window.innerWidth
      const qrBoxSize = Math.min(viewportWidth - 80, 250)

      await html5QrCode.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: qrBoxSize, height: qrBoxSize },
          aspectRatio: 1.0,
          disableFlip: false,
        },
        (decodedText) => {
          if (!hasScannedRef.current) {
            hasScannedRef.current = true
            handleScan(decodedText)
          }
        },
        () => {
          // QR code not found in frame - this is normal, ignore
        }
      )
      
      setIsStarting(false)
    } catch (err: unknown) {
      console.error('Error starting scanner:', err)
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      if (errorMessage.includes('Permission') || errorMessage.includes('NotAllowed')) {
        setError('Camera permission denied. Please allow camera access and try again.')
      } else if (errorMessage.includes('NotFound') || errorMessage.includes('DevicesNotFound')) {
        setError('No camera found. Please ensure your device has a camera.')
      } else {
        setError(`Failed to start camera: ${errorMessage}`)
      }
      setIsStarting(false)
      toast.error('Camera Error', {
        description: 'Please check camera permissions in your browser settings',
      })
    }
  }, [])

  useEffect(() => {
    let mounted = true

    const initCamera = async () => {
      if (!mounted) return
      
      const hasPermission = await requestCameraPermission()
      if (hasPermission && mounted) {
        await startScanner()
      }
    }

    initCamera()

    return () => {
      mounted = false
      stopScanner()
    }
  }, [stopScanner, startScanner])

  const handleScan = (data: string) => {
    // Parse QR code data
    // UPI QR codes typically have format: upi://pay?pa=UPI_ID&pn=NAME&...
    try {
      let upiId = ''
      
      if (data.startsWith('upi://')) {
        // Parse UPI URL
        const url = new URL(data)
        upiId = url.searchParams.get('pa') || ''
      } else if (data.includes('@')) {
        // Direct UPI ID
        upiId = data
      } else {
        // Try to extract UPI ID from any format
        const match = data.match(/([a-zA-Z0-9._-]+@[a-zA-Z]+)/)
        upiId = match ? match[1] : data
      }

      if (upiId) {
        onScan(upiId)
        toast.success('QR Code scanned successfully!', {
          description: `UPI ID: ${upiId}`,
        })
      } else {
        toast.error('Invalid QR code', {
          description: 'Could not extract UPI ID from QR code',
        })
      }
    } catch (err) {
      console.error('Error parsing QR code:', err)
      toast.error('Invalid QR code format')
    }
  }

  const toggleTorch = async () => {
    if (scannerRef.current) {
      try {
        const track = scannerRef.current.getRunningTrackCameraCapabilities()
        if (track.torchFeature().isSupported()) {
          await track.torchFeature().apply(!torchOn)
          setTorchOn(!torchOn)
        }
      } catch (err) {
        console.error('Torch not available:', err)
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 bg-black/50 backdrop-blur-sm">
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>
        <h2 className="text-white font-semibold">Scan QR Code</h2>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
          onClick={toggleTorch}
        >
          {torchOn ? <Flashlight className="h-5 w-5" /> : <FlashlightOff className="h-5 w-5" />}
        </Button>
      </div>

      {/* Scanner Area - Full Screen */}
      <div className="flex-1 relative flex items-center justify-center">
        {/* Permission Checking / Starting State */}
        {(isStarting || permissionState === 'checking') && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
            <div className="text-center px-6">
              <Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" />
              <p className="text-white mt-3 font-medium">
                {permissionState === 'checking' ? 'Requesting camera access...' : 'Starting camera...'}
              </p>
              <p className="text-white/60 text-sm mt-1">
                Please tap "Allow" when prompted
              </p>
            </div>
          </div>
        )}

        {/* Permission Denied or Error State */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-10 p-6">
            <div className="bg-destructive/20 border border-destructive/40 rounded-xl p-6 max-w-sm text-center">
              <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
              <p className="text-white font-medium mb-2">Camera Access Required</p>
              <p className="text-white/70 text-sm mb-4">{error}</p>
              
              {permissionState === 'denied' && (
                <div className="space-y-3">
                  <Button
                    variant="default"
                    className="w-full"
                    onClick={async () => {
                      setError(null)
                      const hasPermission = await requestCameraPermission()
                      if (hasPermission) {
                        await startScanner()
                      }
                    }}
                  >
                    <Camera className="mr-2 h-4 w-4" />
                    Try Again
                  </Button>
                  <p className="text-white/50 text-xs">
                    If camera still doesn't work, check your browser settings
                  </p>
                </div>
              )}
              
              <Button
                variant="outline"
                className="w-full mt-3 text-white border-white/30 hover:bg-white/10"
                onClick={onClose}
              >
                Go Back
              </Button>
            </div>
          </div>
        )}

        {/* QR Scanner Container - Full Width */}
        <div
          id={qrCodeRegionId}
          className="w-full h-full"
          style={{ minHeight: '300px' }}
        />

        {/* Scan Frame Overlay */}
        {!isStarting && !error && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />
              {/* Scan line animation */}
              <div className="absolute left-2 right-2 h-0.5 bg-primary/80 animate-pulse" style={{ top: '50%' }} />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Instructions */}
      <div className="p-4 bg-black/50 backdrop-blur-sm">
        <p className="text-white/80 text-center text-sm">
          Point camera at a UPI QR code to scan
        </p>
        <Button
          variant="outline"
          className="w-full mt-3 text-white border-white/30 hover:bg-white/10"
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
    </div>
  )
}
