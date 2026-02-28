import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useAuthStore } from "@/store/auth-store";
import {
  History,
  LayoutDashboard,
  LogOut,
  QrCode,
  Send,
  User,
  Wallet,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
  { href: "/transactions/send", icon: Send, label: "Send Money" },
  { href: "/scan", icon: QrCode, label: "Scan & Pay" },
  { href: "/transactions/history", icon: History, label: "Transactions" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function Sidebar() {
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);

  return (
    <div className="flex gap-2">
      {navItems.map((item) => {
        const isActive = location.pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "card flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors hover:bg-white/10",
              isActive ? "bg-white/10 text-gradient" : "text-white/80"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        )
      })}
      <Button
        variant="ghost"
        className="flex items-center gap-2 text-red-400 hover:bg-red-400/10 card ml-2"
        onClick={logout}
      >
        <LogOut className="h-5 w-5" />
        Logout
      </Button>
    </div>
  )
}
