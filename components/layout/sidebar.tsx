"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  LogOut,
  Heart,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { getActivity, type ActivityItem } from "@/lib/storage";
import { useEffect, useState } from "react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [activity, setActivity] = useState<ActivityItem[]>([]);

  useEffect(() => {
    setActivity(getActivity().slice(0, 5));
  }, [pathname]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-[#1a2744]/10 bg-[#1a2744] text-[#faf8f5] min-h-screen">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Heart className="h-7 w-7 text-[#c9a227]" fill="#c9a227" />
          <div>
            <p className="font-serif text-lg font-semibold tracking-wide">Élite Match</p>
            <p className="text-xs text-white/50">Concierge Portal</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active ? "bg-[#c9a227]/20 text-[#c9a227]" : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <p className="text-xs font-medium text-[#c9a227] mb-2 uppercase tracking-wider">Recent Activity</p>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {activity.length === 0 ? (
            <p className="text-xs text-white/40">No recent activity</p>
          ) : (
            activity.map((a) => (
              <p key={a.id} className="text-xs text-white/60 line-clamp-2">{a.message}</p>
            ))
          )}
        </div>
      </div>
      <div className="p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="lg:hidden flex border-t border-[#1a2744]/10 bg-white fixed bottom-0 left-0 right-0 z-40">
      {nav.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex-1 flex flex-col items-center py-3 text-xs",
              active ? "text-[#c9a227]" : "text-[#1a2744]/50"
            )}
          >
            <Icon className="h-5 w-5 mb-1" />
            {item.label}
          </Link>
        );
      })}
      <Link href="/dashboard" className="flex-1 flex flex-col items-center py-3 text-xs text-[#1a2744]/50">
        <Users className="h-5 w-5 mb-1" />
        Clients
      </Link>
    </nav>
  );
}
