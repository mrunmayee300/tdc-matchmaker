"use client";

import { useEffect, useState } from "react";
import { AIInsightPanel } from "./ai-insight-panel";
import type { Customer, EnrichedMatch } from "@/types";

export function AIInsightLoader({ customer }: { customer: Customer }) {
  const [topMatch, setTopMatch] = useState<EnrichedMatch | undefined>();

  useEffect(() => {
    fetch(`/api/matches/${customer.id}`)
      .then((r) => r.json())
      .then((data) => setTopMatch(data.matches?.[0]));
  }, [customer.id]);

  return <AIInsightPanel topMatch={topMatch} />;
}
