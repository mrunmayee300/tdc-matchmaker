import OpenAI from "openai";
import type { Customer, PoolProfile, AIMatchInsight } from "@/types";
import { calculateAge } from "@/lib/utils";

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const memoryCache = new Map<string, AIMatchInsight>();

function cacheKey(customerId: string, matchId: string): string {
  return `${customerId}:${matchId}`;
}

function generateFallback(
  customer: Customer,
  match: PoolProfile,
  reasons: string[]
): AIMatchInsight {
  const cName = `${customer.firstName} ${customer.lastName}`;
  const mName = `${match.firstName} ${match.lastName}`;
  const reasonText = reasons.slice(0, 2).join("; ") || "strong lifestyle and values alignment";

  return {
    matchSummary: `${mName} and ${cName} show promising compatibility based on ${reasonText}.`,
    compatibilityExplanation: `Both profiles indicate alignment on family outlook (${customer.wantKids} / ${match.wantKids} on children), ${customer.religion === match.religion ? "shared faith background" : "complementary backgrounds"}, and ${customer.openToRelocate && match.openToRelocate ? "mutual openness to relocation" : "stable geographic preferences"}. Their ${customer.lifestyle} and ${match.lifestyle} lifestyles support a balanced partnership.`,
    personalizedIntroduction: `Dear ${customer.firstName},\n\nWe are pleased to recommend ${mName}, ${calculateAge(match.dob)} years, based in ${match.city}, working as ${match.designation} at ${match.company}. ${mName} shares your priorities around family, career, and life goals. We believe an introductory conversation would be worthwhile.\n\nWarm regards,\nYour Matchmaking Concierge`,
  };
}

export async function generateMatchInsights(
  customer: Customer,
  match: PoolProfile,
  score: number,
  reasons: string[]
): Promise<AIMatchInsight> {
  const key = cacheKey(customer.id, match.id);
  if (memoryCache.has(key)) return memoryCache.get(key)!;

  if (!openai) {
    const fallback = generateFallback(customer, match, reasons);
    memoryCache.set(key, fallback);
    return fallback;
  }

  try {
    const prompt = `You are a premium Indian matchmaking concierge. Generate JSON only with keys: matchSummary (1 sentence), compatibilityExplanation (2-3 sentences), personalizedIntroduction (email body, 3-4 sentences, warm professional tone).

Client: ${customer.firstName} ${customer.lastName}, ${customer.gender}, ${calculateAge(customer.dob)}, ${customer.city}, ${customer.religion}, wants kids: ${customer.wantKids}, lifestyle: ${customer.lifestyle}, career: ${customer.designation}.

Match: ${match.firstName} ${match.lastName}, ${calculateAge(match.dob)}, ${match.city}, ${match.religion}, profession: ${match.designation} at ${match.company}, wants kids: ${match.wantKids}.

Compatibility score: ${score}/100. Reasons: ${reasons.join("; ")}.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Respond with valid JSON only. No markdown." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const text = response.choices[0]?.message?.content?.trim() ?? "";
    const parsed = JSON.parse(text.replace(/```json\n?|\n?```/g, "")) as AIMatchInsight;
    memoryCache.set(key, parsed);
    return parsed;
  } catch {
    const fallback = generateFallback(customer, match, reasons);
    memoryCache.set(key, fallback);
    return fallback;
  }
}

export async function generateMatchEmail(
  customer: Customer,
  match: PoolProfile,
  insight: AIMatchInsight
): Promise<{ subject: string; body: string }> {
  if (!openai) {
    return {
      subject: "Potential Match Recommendation",
      body: insight.personalizedIntroduction,
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Write a professional match recommendation email. Return JSON: { "subject": "...", "body": "..." }. Client: ${customer.firstName}. Match: ${match.firstName} ${match.lastName}, ${match.city}. Context: ${insight.matchSummary}`,
        },
      ],
      temperature: 0.6,
      max_tokens: 400,
    });
    const text = response.choices[0]?.message?.content?.trim() ?? "";
    return JSON.parse(text.replace(/```json\n?|\n?```/g, ""));
  } catch {
    return {
      subject: "Potential Match Recommendation",
      body: insight.personalizedIntroduction,
    };
  }
}

export function getCachedInsight(customerId: string, matchId: string): AIMatchInsight | undefined {
  return memoryCache.get(cacheKey(customerId, matchId));
}
