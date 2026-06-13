"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogOut, Settings, Bell } from "lucide-react";

// 1. Import our Zustand Store and Toaster
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

export function Navbar() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  const fullName = user?.user_metadata?.full_name || "Guest User";

  const userRole = "Frontend Dev";

  const getInitials = (name: string) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }

    return name.charAt(0).toUpperCase();
  };

  const handleLogout = async () => {
    await signOut();
    toast.success("Signed out successfully");
    router.push("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#090E17]/80 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#090E17]/60">
      <div className="container flex h-16 items-center justify-between px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 transition-all hover:opacity-80 group"
          >
            <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:scale-105 transition-transform">
              <LayoutDashboard className="h-5 w-5 text-emerald-400" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">
                CrossX
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                Workspace
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-full transition-colors relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-amber-400 rounded-full border-2 border-[#090E17]" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <Settings className="h-5 w-5" />
          </Button>

          <div className="h-6 w-px bg-white/10 mx-1 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-3 px-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="text-right">
              <p className="text-sm font-bold text-white leading-none">
                {fullName}
              </p>
              <p className="text-xs text-slate-500 mt-1">{userRole}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-emerald-500 flex items-center justify-center border-2 border-[#090E17] shadow-sm">
              <span className="text-sm font-bold text-slate-950">
                {getInitials(fullName)}
              </span>
            </div>
          </div>

          <Button
            onClick={handleLogout}
            variant="ghost"
            className="text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all font-medium ml-2"
          >
            <LogOut className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Sign Out</span>
          </Button>
        </div>
      </div>
    </nav>
  );
}
