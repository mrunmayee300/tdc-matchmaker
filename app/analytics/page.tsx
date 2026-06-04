"use client";

import { useEffect, useState } from "react";
import { AuthGuard } from "@/components/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ScoreDistributionChart,
  PieDistributionChart,
  CitiesBarChart,
} from "@/components/analytics/charts";
import { Skeleton } from "@/components/ui/skeleton";

interface AnalyticsData {
  scoreDistribution: { name: string; value: number }[];
  statusDistribution: { name: string; value: number }[];
  topCities: { name: string; value: number }[];
  religionDistribution: { name: string; value: number }[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then(setData);
  }, []);

  return (
    <AuthGuard>
      <AppShell>
        <header className="border-b border-[#1a2744]/10 bg-white px-6 py-5">
          <h1 className="font-serif text-2xl font-semibold text-[#1a2744]">Match Analytics</h1>
          <p className="text-sm text-[#1a2744]/60 mt-0.5">Portfolio insights and distributions</p>
        </header>
        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Match Score Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {data ? <ScoreDistributionChart data={data.scoreDistribution} /> : <Skeleton className="h-[280px]" />}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Customer Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {data ? <PieDistributionChart data={data.statusDistribution} title="" /> : <Skeleton className="h-[280px]" />}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Top Cities</CardTitle>
            </CardHeader>
            <CardContent>
              {data ? <CitiesBarChart data={data.topCities} /> : <Skeleton className="h-[280px]" />}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Religion Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {data ? <PieDistributionChart data={data.religionDistribution} title="" /> : <Skeleton className="h-[280px]" />}
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
