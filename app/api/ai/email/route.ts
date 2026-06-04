import { NextResponse } from "next/server";
import { getCustomerById } from "@/services/customer-service";
import poolMale from "@/data/pool-male.json";
import poolFemale from "@/data/pool-female.json";
import type { PoolProfile, AIMatchInsight } from "@/types";
import { generateMatchEmail } from "@/services/ai-service";

const pool = [...(poolMale as PoolProfile[]), ...(poolFemale as PoolProfile[])];

export async function POST(request: Request) {
  const body = await request.json();
  const { customerId, matchId, insight } = body as {
    customerId: string;
    matchId: string;
    insight?: AIMatchInsight;
  };

  const customer = getCustomerById(customerId);
  const match = pool.find((p) => p.id === matchId);
  if (!customer || !match) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const fallbackInsight = insight ?? {
    matchSummary: "",
    compatibilityExplanation: "",
    personalizedIntroduction: `We recommend ${match.firstName} ${match.lastName} as a potential match for you.`,
  };

  const email = await generateMatchEmail(customer, match, fallbackInsight);
  return NextResponse.json(email);
}
