import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LoadingSpinner } from '@/components/shared/loading-spinner'
import { AuthGuard } from '@/components/auth/auth-guard'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { AuthLayout } from '@/components/layout/auth-layout'

// Lazy load pages
const LoginPage = lazy(() => import('@/pages/auth/login'))
const RegisterPage = lazy(() => import('@/pages/auth/register'))
const DashboardPage = lazy(() => import('@/pages/dashboard'))
const WalletPage = lazy(() => import('@/pages/wallet'))
const SendMoneyPage = lazy(() => import('@/pages/transactions/send'))
const HistoryPage = lazy(() => import('@/pages/transactions/history'))
const ScanAndPayPage = lazy(() => import('@/pages/scan'))
const ProfilePage = lazy(() => import('@/pages/profile'))
const NotFoundPage = lazy(() => import('@/pages/not-found'))

function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Suspense fallback={<LoadingSpinner fullScreen />}>
          <Routes>
            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Protected Routes */}
            <Route
              element={
                <AuthGuard>
                  <DashboardLayout />
                </AuthGuard>
              }
            >
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/wallet" element={<WalletPage />} />
              <Route path="/transactions/send" element={<SendMoneyPage />} />
              <Route path="/transactions/history" element={<HistoryPage />} />
              <Route path="/scan" element={<ScanAndPayPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  )
}

export default App
