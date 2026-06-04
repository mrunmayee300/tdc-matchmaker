"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthGuard } from "@/components/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { ProfileCard } from "@/components/customer/profile-card";
import { JourneyTimeline } from "@/components/customer/journey-timeline";
import { NotesPanel } from "@/components/customer/notes-panel";
import { MatchRecommendations } from "@/components/customer/match-recommendations";
import { MatchPoolPanel } from "@/components/customer/match-pool-panel";
import { QuickActions } from "@/components/customer/quick-actions";
import { AIInsightLoader } from "@/components/customer/ai-insight-loader";
import customersData from "@/data/customers.json";
import type { Customer } from "@/types";

export default function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const customers = customersData as Customer[];
  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <AuthGuard>
        <AppShell>
          <div className="p-8 text-center">
            <p className="text-[#1a2744]/60">Customer not found</p>
            <Link href="/dashboard" className="text-[#c9a227] mt-2 inline-block">Back to Dashboard</Link>
          </div>
        </AppShell>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <AppShell>
        <header className="border-b border-[#1a2744]/10 bg-white px-6 py-4">
          <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-[#1a2744]/60 hover:text-[#1a2744] mb-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="font-serif text-2xl font-semibold text-[#1a2744]">
            {customer.firstName} {customer.lastName}
          </h1>
        </header>
        <div className="p-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <ProfileCard customer={customer} />
            <div className="rounded-xl border border-[#1a2744]/10 bg-white p-6">
              <h3 className="font-semibold text-[#1a2744] mb-2">Customer Journey</h3>
              <JourneyTimeline current={customer.journeyStage} />
            </div>
            <MatchPoolPanel customer={customer} />
            <div>
              <h3 className="font-semibold text-[#1a2744] mb-4">Top Match Recommendations</h3>
              <p className="text-sm text-[#1a2744]/50 mb-4">
                Top 5 scored from the full opposite-gender pool (60%+ threshold).
              </p>
              <MatchRecommendations customer={customer} />
            </div>
          </div>
          <div className="space-y-6">
            <QuickActions />
            <AIInsightLoader customer={customer} />
            <NotesPanel customerId={customer.id} />
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
