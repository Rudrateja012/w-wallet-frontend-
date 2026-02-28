import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="glass min-h-screen flex items-center justify-center">
      <Outlet />
    </div>
  )
}
