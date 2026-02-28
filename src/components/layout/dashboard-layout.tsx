import { Outlet } from 'react-router-dom'
import { Sidebar } from './sidebar'
import { Navbar } from './navbar'
import { MobileHeader } from './mobile-header'
import { BottomNav } from './bottom-nav'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'
import { useEffect } from 'react'
import { useMediaQuery } from '@/hooks/use-media-query'

export function DashboardLayout() {
  const { sidebarOpen, setSidebarOpen } = useAppStore()
  const isDesktop = useMediaQuery('(min-width: 768px)')

  useEffect(() => {
    if (isDesktop) {
      setSidebarOpen(true)
    } else {
      setSidebarOpen(false)
    }
  }, [isDesktop, setSidebarOpen])

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#232526] to-[#7fbcff]">
      {/* Top Navigation Bar */}
      <nav className="glass flex items-center justify-between px-8 py-4 shadow-lg">
        <div className="flex items-center gap-6">
          <Sidebar />
          <span className="text-gradient text-2xl font-bold tracking-wide">E-Wallet</span>
        </div>
        <Navbar />
      </nav>

      {/* Main Content Area as Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 p-8">
        {/* Left Panel (optional widgets or nav) */}
        <div className="hidden md:block md:col-span-3">
          {/* You can add quick links, stats, or widgets here */}
        </div>
        {/* Main Content */}
        <main className="col-span-1 md:col-span-6">
          <div className="card p-6 md:p-10 shadow-xl">
            <Outlet />
          </div>
        </main>
        {/* Right Panel (optional widgets or ads) */}
        <div className="hidden md:block md:col-span-3">
          {/* You can add notifications, ads, or widgets here */}
        </div>
      </div>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  )
}
