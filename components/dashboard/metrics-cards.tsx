import { Users, Heart, Send, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { DashboardMetrics } from "@/types";

const items = [
  { key: "totalCustomers" as const, label: "Total Customers", icon: Users, color: "text-[#1a2744]" },
  { key: "activeMatches" as const, label: "Active Matches", icon: Heart, color: "text-[#c9a227]" },
  { key: "matchesSent" as const, label: "Matches Sent", icon: Send, color: "text-blue-600" },
  { key: "successRate" as const, label: "Success Rate", icon: TrendingUp, color: "text-emerald-600", suffix: "%" },
];

export function MetricsCards({ metrics }: { metrics: DashboardMetrics }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((item) => {
        const Icon = item.icon;
        const value = metrics[item.key];
        return (
          <Card key={item.key} className="overflow-hidden border-[#1a2744]/10 bg-white">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#1a2744]/60">{item.label}</p>
                  <p className="text-3xl font-serif font-semibold text-[#1a2744] mt-1">
                    {value}{item.suffix ?? ""}
                  </p>
                </div>
                <div className="rounded-lg bg-[#faf8f5] p-2.5">
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
