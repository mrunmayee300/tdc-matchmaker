import { NextResponse } from "next/server";
import { getCustomerById, getMatchesForCustomer, getPoolStats } from "@/services/customer-service";
import { generateMatchInsights } from "@/services/ai-service";
import { getRadarDimensions } from "@/services/matching-engine";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const customer = getCustomerById(id);
  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const matches = getMatchesForCustomer(id, 5);
  const enriched = await Promise.all(
    matches.map(async (m) => {
      const ai = await generateMatchInsights(customer, m.profile, m.score, m.reasons);
      const radar = getRadarDimensions(customer, m.profile);
      return { ...m, ai, radar };
    })
  );

  const poolStats = getPoolStats(id);

  return NextResponse.json({
    matches: enriched,
    poolStats,
    evaluatedCount: poolStats?.poolSize ?? 0,
  });
}
