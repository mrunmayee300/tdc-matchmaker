"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProfileAvatar } from "@/components/ui/profile-avatar";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { calculateAge, getScoreColor } from "@/lib/utils";
import { addSentMatch } from "@/lib/storage";
import { CompatibilityRadar } from "./compatibility-radar";
import type { Customer, EnrichedMatch } from "@/types";

export function MatchRecommendations({ customer }: { customer: Customer }) {
  const [matches, setMatches] = useState<EnrichedMatch[]>([]);
  const [poolSize, setPoolSize] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<EnrichedMatch | null>(null);
  const [emailPreview, setEmailPreview] = useState<{ subject: string; body: string } | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch(`/api/matches/${customer.id}`)
      .then((r) => r.json())
      .then((data) => {
        setMatches(data.matches ?? []);
        setPoolSize(data.evaluatedCount ?? data.poolStats?.poolSize ?? null);
      })
      .finally(() => setLoading(false));
  }, [customer.id]);

  const openSendModal = async (match: EnrichedMatch) => {
    setSelected(match);
    setEmailPreview(null);
    const res = await fetch("/api/ai/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId: customer.id,
        matchId: match.profile.id,
        insight: match.ai,
      }),
    });
    const data = await res.json();
    setEmailPreview(data);
  };

  const sendMatch = () => {
    if (!selected || !emailPreview) return;
    setSending(true);
    addSentMatch({
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      matchId: selected.profile.id,
      matchName: `${selected.profile.firstName} ${selected.profile.lastName}`,
      score: selected.score,
      subject: emailPreview.subject,
      body: emailPreview.body,
    });
    toast.success("Match Sent Successfully");
    setSelected(null);
    setSending(false);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-40 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-[#1a2744]/60">No matches above 60% compatibility threshold</p>
      </Card>
    );
  }

  return (
    <>
      {poolSize !== null && poolSize >= 100 && (
        <p className="text-xs text-[#1a2744]/50 mb-2">
          Algorithm evaluated all {poolSize} opposite-gender pool profiles.
        </p>
      )}
      <div className="space-y-4">
        {matches.map((m) => (
          <Card key={m.profile.id} className="overflow-hidden hover:border-[#c9a227]/30 transition-colors">
            <CardContent className="p-5">
              <div className="flex flex-col md:flex-row gap-4">
                <ProfileAvatar
                  firstName={m.profile.firstName}
                  lastName={m.profile.lastName}
                  id={m.profile.id}
                  size="md"
                  showRing
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-[#1a2744]">
                        {m.profile.firstName} {m.profile.lastName}
                      </h4>
                      <p className="text-sm text-[#1a2744]/60">
                        {calculateAge(m.profile.dob)} · {m.profile.city} · {m.profile.designation}
                      </p>
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${getScoreColor(m.score)}`}>
                      {m.score}%
                    </span>
                  </div>
                  {m.confidence !== undefined && (
                    <p className="text-xs text-[#1a2744]/50 mt-1">Match Confidence: {m.confidence}%</p>
                  )}
                  {m.ai && (
                    <div className="mt-3 flex gap-2 items-start">
                      <Sparkles className="h-4 w-4 text-[#c9a227] shrink-0 mt-0.5" />
                      <p className="text-sm text-[#1a2744]/80 italic">{m.ai.matchSummary}</p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {m.reasons.slice(0, 2).map((r) => (
                      <Badge key={r} variant="default" className="text-xs">{r}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 md:w-36">
                  <CompatibilityRadar data={m.radar ?? []} />
                  <Button variant="gold" size="sm" onClick={() => openSendModal(m)}>
                    <Send className="h-4 w-4" />
                    Send Match
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Send Match Recommendation</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-white border">
                <div>
                  <p className="text-xs text-[#1a2744]/50">Customer</p>
                  <p className="font-medium">{customer.firstName} {customer.lastName}</p>
                </div>
                <div>
                  <p className="text-xs text-[#1a2744]/50">Suggested Match</p>
                  <p className="font-medium">{selected.profile.firstName} {selected.profile.lastName}</p>
                </div>
              </div>
              {emailPreview ? (
                <>
                  <div>
                    <p className="text-xs text-[#1a2744]/50 mb-1">Subject</p>
                    <p className="font-medium">{emailPreview.subject}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#1a2744]/50 mb-1">Body</p>
                    <p className="whitespace-pre-wrap text-[#1a2744]/80">{emailPreview.body}</p>
                  </div>
                  <Button variant="gold" className="w-full" onClick={sendMatch} disabled={sending}>
                    Confirm & Send
                  </Button>
                </>
              ) : (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-24 w-full" />
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
