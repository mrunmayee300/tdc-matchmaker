"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AuthGuard } from "@/components/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { MetricsCards } from "@/components/dashboard/metrics-cards";
import { CustomerTable } from "@/components/dashboard/customer-table";
import { getSentCount } from "@/lib/storage";
import type { Customer, DashboardMetrics } from "@/types";
import customersData from "@/data/customers.json";
import { getDashboardMetrics } from "@/services/customer-service";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const customers = customersData as Customer[];

  useEffect(() => {
    setMetrics(getDashboardMetrics(getSentCount()));
  }, []);

  return (
    <AuthGuard>
      <AppShell>
        <header className="border-b border-[#1a2744]/10 bg-white px-6 py-5">
          <h1 className="font-serif text-2xl font-semibold text-[#1a2744]">Dashboard</h1>
          <p className="text-sm text-[#1a2744]/60 mt-0.5">Manage your assigned clientele</p>
        </header>
        <div className="p-6 space-y-6">
          {metrics ? <MetricsCards metrics={metrics} /> : (
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-24 rounded-xl bg-[#1a2744]/5 animate-pulse" />
              ))}
            </div>
          )}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#1a2744]">Assigned Customers</h2>
              <Link href="/analytics" className="text-sm text-[#c9a227] hover:underline">
                View Analytics →
              </Link>
            </div>
            <CustomerTable customers={customers} />
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
