import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EnrichedMatch } from "@/types";

export function AIInsightPanel({ topMatch }: { topMatch?: EnrichedMatch }) {
  if (!topMatch?.ai) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#c9a227]" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#1a2744]/50">Load matches to see AI-powered insights</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-[#c9a227]/20 bg-gradient-to-br from-white to-[#faf8f5]">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#c9a227]" />
          AI Insight Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-xs font-medium text-[#c9a227] uppercase">Top Match Summary</p>
          <p className="mt-1 text-[#1a2744]/80">{topMatch.ai.matchSummary}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-[#c9a227] uppercase">Compatibility</p>
          <p className="mt-1 text-[#1a2744]/80">{topMatch.ai.compatibilityExplanation}</p>
        </div>
      </CardContent>
    </Card>
  );
}
