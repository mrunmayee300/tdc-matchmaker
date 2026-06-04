"use client";

import { Sidebar, MobileNav } from "./sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#faf8f5]">
      <Sidebar />
      <main className="flex-1 flex flex-col pb-20 lg:pb-0">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
