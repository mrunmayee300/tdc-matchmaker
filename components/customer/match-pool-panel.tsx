"use client";

import { useEffect, useState } from "react";
import { Users, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProfileAvatar } from "@/components/ui/profile-avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { Customer } from "@/types";

interface PoolPreviewItem {
  id: string;
  name: string;
  age: number;
  city: string;
  profession: string;
  religion: string;
}

interface PoolResponse {
  stats: {
    oppositeGender: string;
    poolSize: number;
    meetsMinimum: boolean;
  };
  preview: PoolPreviewItem[];
  remaining: number;
}

export function MatchPoolPanel({ customer }: { customer: Customer }) {
  const [data, setData] = useState<PoolResponse | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/pool/${customer.id}?preview=15`)
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, [customer.id]);

  if (loading) {
    return <Skeleton className="h-24 w-full rounded-xl" />;
  }

  if (!data?.stats) return null;

  const { stats, preview, remaining } = data;

  return (
    <Card className="border-[#1a2744]/10">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-4 w-4 text-[#c9a227]" />
            Opposite-Gender Match Pool
          </CardTitle>
          <Badge variant={stats.meetsMinimum ? "success" : "warning"}>
            {stats.poolSize} loaded
          </Badge>
        </div>
        <p className="text-sm text-[#1a2744]/60">
          Matching <span className="font-medium text-[#1a2744]">{customer.firstName}</span> against{" "}
          <span className="font-medium">{stats.poolSize}</span> {stats.oppositeGender} profiles
          {stats.meetsMinimum ? " (meets 100+ requirement)" : ""}.
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-between text-[#1a2744]/70"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide pool preview" : `Preview pool (${preview.length} of ${stats.poolSize})`}
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
        {expanded && (
          <div className="max-h-64 overflow-y-auto space-y-2 border-t border-[#1a2744]/10 pt-3">
            {preview.map((p) => {
              const [firstName, ...rest] = p.name.split(" ");
              const lastName = rest.join(" ") || "";
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-[#faf8f5]"
                >
                  <ProfileAvatar firstName={firstName} lastName={lastName} id={p.id} size="sm" />
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-medium text-[#1a2744] truncate">{p.name}</p>
                    <p className="text-xs text-[#1a2744]/50 truncate">
                      {p.age} · {p.city} · {p.profession}
                    </p>
                  </div>
                </div>
              );
            })}
            {remaining > 0 && (
              <p className="text-xs text-center text-[#1a2744]/50 py-2">
                + {remaining} more profiles in pool
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
